import Link from "next/link";

export default function About() {
  return (
    <div className="prose m-8">
      <h1>About</h1>
      <h2>The Team</h2>
      <p>
        This website was designed by Kethan Vegunta, Aarush Tahiliani, Aadi
        Dahake, and Harshita Keerthipati.
      </p>
      <h2>Technical Design Details</h2>
      <p>
        This website was created using{" "}
        <Link className="link" href="https://nextjs.org">
          Next.js
        </Link>
        ,{" "}
        <Link className="link" href="https://react.dev">
          React
        </Link>
        ,{" "}
        <Link className="link" href="https://tailwindcss.com">
          TailwindCSS
        </Link>
        , and{" "}
        <Link className="link" href="https://ui.shadcn.com">
          Shadcn/ui
        </Link>
        .
      </p>
      <p>
        No template engine websites, tools, and sites that generate HTML from
        text, markdown, or script files were used during the creation of this
        website.
      </p>
    </div>
  );
}
