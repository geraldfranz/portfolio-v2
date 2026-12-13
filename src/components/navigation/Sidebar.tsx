import { NavLink } from "react-router-dom";
import {
  Briefcase,
  FolderGit2,
  Mail,
  Moon,
  MoveUpRight,
  Sun,
  User,
} from "lucide-react";
import Logo from "@/components/Logo";
import { profile } from "@/data/profile";
import type { Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface SidebarProps {
  onNavigate?: () => void;
  theme: Theme;
  onThemeChange: (theme: Theme, origin: { x: number; y: number }) => void;
}

const links = [
  { to: "/", label: "about", icon: User },
  { to: "/experience", label: "experience", icon: Briefcase },
  { to: "/projects", label: "projects", icon: FolderGit2 },
  { to: "/contact", label: "contact", icon: Mail },
];

const themeOptions = [
  { value: "light", label: "Light mode", icon: Sun },
  { value: "dark", label: "Dark mode", icon: Moon },
] as const;

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "flex items-center gap-3 rounded-md px-2 py-1.5 font-mono text-[13px] transition",
    isActive
      ? "bg-gradient-to-r from-foreground/10 to-transparent text-foreground"
      : "text-foreground/55 hover:text-foreground",
  );

const dividerClass =
  "my-4 h-px bg-gradient-to-r from-foreground/15 to-transparent";

export default function Sidebar({
  onNavigate,
  theme,
  onThemeChange,
}: SidebarProps) {
  return (
    <div className="flex h-full flex-col px-4 py-6">
      <NavLink to="/" end onClick={onNavigate} className="w-fit px-2">
        <Logo />
      </NavLink>

      <nav className="mt-8">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={onNavigate}
            className={linkClass}
          >
            <Icon size={14} /> {label}
          </NavLink>
        ))}

        <div className={dividerClass} />

        <a
          href={profile.journeyBlog}
          target="_blank"
          rel="noreferrer"
          className={linkClass({ isActive: false })}
        >
          <MoveUpRight size={14} /> journey blog
        </a>
      </nav>

      <div className="mt-auto pt-8">
        <div className="mx-auto mb-5 flex w-fit items-center gap-0.5 rounded-full border border-foreground/10 bg-foreground/[0.03] p-0.5">
          {themeOptions.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();

                onThemeChange(value, {
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                });
              }}
              aria-label={label}
              aria-pressed={theme === value}
              className={cn(
                "flex h-7 w-7 cursor-pointer items-center justify-center rounded-full transition",
                theme === value
                  ? "bg-background text-foreground shadow-sm dark:bg-neutral-800"
                  : "text-foreground/40 hover:text-foreground",
              )}
            >
              <Icon size={13} />
            </button>
          ))}
        </div>

        <p className="px-2 text-xs leading-relaxed text-foreground/45">
          For work, collabs and everything else, reach me at
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-2 block break-words px-2 font-mono text-xs text-foreground"
        >
          {profile.email.split("@")[0]}
          <wbr />@{profile.email.split("@")[1]}
        </a>
      </div>
    </div>
  );
}
