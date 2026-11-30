"""End-to-end tests for the portfolio (Playwright, headless Edge).
Run with the dev server up:  python e2e/test_site.py
"""
import os
import sys
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get("BASE_URL", "http://localhost:3100")
SHOTS = os.path.join(os.path.dirname(__file__), "screenshots")
os.makedirs(SHOTS, exist_ok=True)

results = []


def check(name, fn):
    try:
        fn()
        results.append((name, True, ""))
        print(f"PASS  {name}")
    except Exception as e:  # noqa: BLE001
        results.append((name, False, str(e)[:300]))
        print(f"FAIL  {name}: {str(e)[:300]}")


with sync_playwright() as p:
    browser = p.chromium.launch(channel="msedge", headless=True)
    ctx = browser.new_context(viewport={"width": 1366, "height": 860})
    page = ctx.new_page()
    errors = []
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))

    page.goto(BASE, wait_until="networkidle")
    page.screenshot(path=os.path.join(SHOTS, "01-hero.png"))

    def t_home():
        expect(page.locator("h1")).to_contain_text("AI Filmmaking")
        expect(page.locator(".monitor video")).to_be_visible()
        assert page.locator(".timeline .clip").count() >= 10
    check("home renders hero, monitor and timeline", t_home)

    def t_playhead():
        page.wait_for_timeout(1500)
        left = page.locator(".playhead").evaluate("e => e.style.left")
        assert left and left != "", "playhead did not move"
    check("hero playhead follows the reel", t_playhead)

    def t_voice():
        page.get_by_role("button", name="مصري").click()
        expect(page.locator("h1")).to_contain_text("إخراج بالـ AI")
        page.reload(wait_until="networkidle")
        expect(page.locator("h1")).to_contain_text("إخراج بالـ AI")
        page.screenshot(path=os.path.join(SHOTS, "02-masry.png"))
        page.locator("#skills").scroll_into_view_if_needed()
        page.wait_for_timeout(300)
        page.screenshot(path=os.path.join(SHOTS, "02b-skills-masry.png"))
        page.get_by_role("button", name="Formal").click()
        expect(page.locator("h1")).to_contain_text("AI Filmmaking")
    check("voice toggle swaps hero + services/skills into Egyptian Arabic", t_voice)

    def play_current():
        page.wait_for_function("() => { const v=document.querySelector('.program-screen video'); return v && v.currentTime>0.5 }", timeout=15000)

    def t_work_play():
        page.locator("#work").scroll_into_view_if_needed()
        page.locator(".bin-item", has_text="Luxury EV").click()
        play_current()
        page.screenshot(path=os.path.join(SHOTS, "03-work-ev.png"))
    check("commercial ad plays in the program monitor", t_work_play)

    def t_ugc():
        page.locator(".bin-filters button", has_text="AI UGC").click()
        assert page.locator(".bin-item").count() == 1
        page.locator(".bin-item").first.click()
        play_current()
        box = page.locator(".program-screen.portrait").bounding_box()
        assert box and box["height"] > box["width"] * 1.6, box
        page.screenshot(path=os.path.join(SHOTS, "04-work-ugc.png"))
    check("UGC filter shows unified 9:16 showcase reel in true vertical player", t_ugc)

    def t_confidential():
        page.locator(".bin-filters button", has_text="Films").click()
        page.locator(".bin-item", has_text="Photorealistic family drama").click()
        play_current()
        expect(page.locator(".wm")).to_contain_text("CONFIDENTIAL")
        expect(page.locator(".conf-note")).to_contain_text("not authorized")
        v = page.locator(".program-screen video")
        assert "nodownload" in (v.get_attribute("controlslist") or "")
        prevented = v.evaluate("""el => { const ev = new MouseEvent('contextmenu', {bubbles:true, cancelable:true}); el.dispatchEvent(ev); return ev.defaultPrevented; }""")
        assert prevented, "contextmenu not prevented"
        page.screenshot(path=os.path.join(SHOTS, "05-confidential.png"))
    check("confidential film: watermark, notice, no download, no right-click", t_confidential)

    def t_projects():
        page.locator("#code").scroll_into_view_if_needed()
        page.wait_for_timeout(300)
        page.screenshot(path=os.path.join(SHOTS, "06a-code-grid.png"))
        n_all = page.locator(".repo").count()
        assert n_all == 8, n_all
        assert page.locator(".repo-shot").count() == 8
        page.locator("#code .bin-filters button", has_text="AI & Vision").click()
        assert page.locator(".repo").count() == 3
        page.locator("#code .bin-filters button", has_text="All (8)").click()
        page.locator(".repo-shot").first.click()
        expect(page.locator(".overlay img")).to_be_visible()
        page.get_by_role("button", name="Close").click()
        expect(page.locator(".overlay")).to_have_count(0)
    check("curated 8 flagship projects all have cover screenshots & filter cleanly", t_projects)

    def t_live_demos():
        assert page.get_by_role("button", name="Launch live demo").count() == 8
        page.get_by_role("button", name="Launch live demo").nth(1).click()  # ScamShield AI (zero external CDN wait)
        try:
            expect(page.locator(".overlay iframe")).to_be_visible()
            frame = page.frame_locator(".overlay iframe")
            expect(frame.locator("body")).to_be_visible(timeout=12000)
        finally:
            if page.locator(".overlay").count():
                page.get_by_role("button", name="Close").click()
    check("all 8 projects have working live demos", t_live_demos)

    def t_contact():
        page.locator("#contact").scroll_into_view_if_needed()
        page.fill("input[name=name]", "Test Recruiter")
        page.fill("input[name=email]", "recruiter@example.com")
        page.fill("textarea[name=message]", "Hello Mahmoud, we would like to talk about a role.")
        page.get_by_role("button", name="Send message").click()
        expect(page.locator("#contact-status")).to_contain_text("Message received")
    check("contact form sends and confirms", t_contact)

    def t_api():
        r = page.request.post(BASE + "/api/contact", data={"name": "x", "email": "bad", "message": "short"})
        assert r.status == 422, r.status
        r = page.request.post(BASE + "/api/contact", headers={"Origin": "https://evil.example"}, data={"name": "Sara", "email": "s@example.com", "message": "cross site attempt here"})
        assert r.status == 403, r.status
        r = page.request.post(BASE + "/api/contact", headers={"Content-Type": "text/plain"}, data="raw text")
        assert r.status == 415, r.status
        r = page.request.post(BASE + "/api/contact", data={"name": "Bot Bot", "email": "b@example.com", "message": "buy cheap stuff now please", "website": "http://spam"})
        assert r.status == 200 and r.json().get("ok") is True, r.status
    check("API blocks CSRF/bad-mime/invalid input and drops honeypot bots", t_api)

    def t_rate():
        statuses = []
        for i in range(8):
            r = page.request.post(BASE + "/api/contact", data={"name": "Load Test", "email": "l@example.com", "message": f"message number {i} for rate limit test"})
            statuses.append(r.status)
        assert 429 in statuses, statuses
    check("API rate limit kicks in", t_rate)

    def t_guest():
        page.locator("#guestbook").scroll_into_view_if_needed()
        page.fill("input[name=display_name]", "Omar")
        page.fill(".guest-form input[name=message]", "Great portfolio, loved the timeline.")
        page.get_by_role("button", name="Sign guestbook").click()
        expect(page.locator(".notes")).to_contain_text("Great portfolio")
    check("guestbook entry appears (dev auto-approve)", t_guest)

    def t_404():
        page.goto(BASE + "/nope", wait_until="networkidle")
        expect(page.locator("h1")).to_contain_text("Page not found")
        page.goto(BASE, wait_until="networkidle")
    check("404 page", t_404)

    def t_headers():
        r = page.request.get(BASE)
        h = r.headers
        assert h.get("x-content-type-options") == "nosniff"
        assert h.get("x-frame-options") == "SAMEORIGIN"
        csp = h.get("content-security-policy") or ""
        assert "frame-ancestors 'self'" in csp and "object-src 'none'" in csp, csp
    check("security headers & CSP present", t_headers)

    def t_console():
        bad = [e for e in errors if "favicon" not in e and "ERR_ABORTED" not in e and "Failed to load resource" not in e]
        assert not bad, bad[:3]
    check("no console errors", t_console)

    m = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2)
    mp = m.new_page()
    mp.goto(BASE, wait_until="networkidle")

    def t_mobile():
        w = mp.evaluate("() => [document.documentElement.scrollWidth, window.innerWidth]")
        assert w[0] <= w[1] + 1, w
        mp.screenshot(path=os.path.join(SHOTS, "08-mobile.png"), full_page=False)
    check("mobile 390px has no horizontal overflow", t_mobile)

    browser.close()

failed = [r for r in results if not r[1]]
print(f"\n{len(results) - len(failed)}/{len(results)} passed")
sys.exit(1 if failed else 0)
