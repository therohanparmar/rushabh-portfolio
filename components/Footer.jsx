import Icon from "./Icon";
import content, { site, activeSocials } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="mt-10">
      <div className="mx-[6%] flex flex-col-reverse items-center justify-between gap-6 border-t border-line py-6 sm:mx-[10%] sm:flex-row">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. {content.footer.copyright}
        </p>
        <ul className="flex items-center gap-5">
          {activeSocials.map((s) => (
            <li key={s.name}>
              <a
                href={s.url}
                {...(s.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={s.name}
                className="block text-2xl text-muted transition-all duration-300 hover:scale-125 hover:text-brand"
              >
                <Icon name={s.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
