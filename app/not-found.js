import Link from "next/link";
import content from "@/lib/content";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  const { notFound } = content;
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="font-mono text-sm text-brand">Error 404</p>
      <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">{notFound.heading}</h1>
      <p className="mt-4 max-w-md text-muted">{notFound.text}</p>
      <Link href="/" className="btn-primary mt-8">
        {notFound.button}
      </Link>
    </section>
  );
}
