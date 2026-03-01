import { Heart, Link } from "lucide-react";

export function Footer() {
  return (
    <footer className="flex flex-row justify-between border-t border-muted-foreground/30 items-center px-4 py-2 mt-12 text-sm text-muted-foreground">
      <span className=" flex items-center gap-1 itmes-center">
        Built with <Heart className="size-3.5" /> by Caelan for Devsoc 2026
        Recruitment
      </span>

      <a className="underline" href="https://caelangray.com">
        portfolio
      </a>
    </footer>
  );
}
