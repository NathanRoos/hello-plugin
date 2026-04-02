import Link from "next/link";
import { usePathname } from "next/navigation";

export function HelloNavItem({ path }: { path: string }) {
  const pathname = usePathname();
  const href = path;
  const active = pathname === href || pathname.startsWith(href + "/");

  return (
    <Link
      href={href}
      className={[
        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-sidebar-accent text-sidebar-accent-foreground"
          : "text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
      ].join(" ")}
    >
      Hello
    </Link>
  );
}
