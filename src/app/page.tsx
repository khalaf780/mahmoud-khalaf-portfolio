import { Hero } from "@/components/Hero";
import { TopBar } from "@/components/TopBar";
import { WorkBin } from "@/components/WorkBin";
import { Repos } from "@/components/Repos";
import { Journey, Skills } from "@/components/Sections";
import { Contact } from "@/components/Contact";
import { Konami } from "@/components/Konami";
import { T } from "@/components/ModeProvider";
import { getRepoStats, safeGithubUser } from "@/lib/github";

// Server Component: GitHub stats are fetched on the server (cached 1h), never from the browser.
export default async function Home() {
  const stats = await getRepoStats();
  const user = safeGithubUser(process.env.GITHUB_USERNAME);
  const mediaBase = process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? "";

  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <WorkBin mediaBase={mediaBase} />
        <Repos stats={stats} user={user} />
        <Journey />
        <Skills />
        <Contact />
      </main>
      <footer className="footer">
        <p><T k="footer.line" /></p>
        <a href="#top"><T k="footer.top" /></a>
      </footer>
      <Konami />
    </>
  );
}
