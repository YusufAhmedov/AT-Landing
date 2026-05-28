import Link from "next/link";
import { Typography } from "alif-ui";

export function Footer() {
  return (
    <footer
      className="border-t px-4 py-6 sm:px-15"
      style={{ borderColor: "var(--brand/border/color/tertiary, rgba(77, 88, 118, 0.1))" }}
    >
      <div className="mx-auto flex max-w-[1320px] flex-col items-center gap-4 sm:flex-row sm:justify-between sm:gap-0">
        <Link href="/" aria-label="На главную">
          <Typography variant="body" size="m" color="var(--brand/content/link/default,#0046FD)">
            © 2026. alif tech
          </Typography>
        </Link>

        <Typography variant="body" size="m" color="var(--brand/content/secondary,rgba(0,0,0,0.5))">
          Privacy Policy
        </Typography>

        <Typography
          variant="body"
          size="m"
          color="var(--brand/content/secondary,rgba(0,0,0,0.5))"
          className="flex items-center gap-1"
        >
          Создано с{" "}
          <span role="img" aria-label="любовь" className="text-[#0046FD]">
            ♥
          </span>{" "}
          командой{" "}
          <Typography
            element="span"
            variant="body"
            size="m"
            weight="semi-bold"
            color="var(--brand/content/default,black)"
          >
            Alif Tech
          </Typography>
        </Typography>
      </div>
    </footer>
  );
}
