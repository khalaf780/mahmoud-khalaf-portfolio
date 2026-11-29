import { T } from "@/components/ModeProvider";

export default function NotFound() {
  return (
    <main className="notfound">
      <p className="code404">404</p>
      <h1><T k="nf.title" /></h1>
      <p><T k="nf.body" /></p>
      <a className="btn primary" href="/"><T k="nf.back" /></a>
    </main>
  );
}
