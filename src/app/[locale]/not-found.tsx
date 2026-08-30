import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { buttonClass } from "@/components/ui/Button";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <Container className="py-24 text-center">
      <p className="text-6xl font-extrabold text-brand-700">404</p>
      <h1 className="mt-4 text-2xl font-bold text-ink-900">{t("title")}</h1>
      <p className="mt-2 text-ink-700">{t("description")}</p>
      <Link href="/" className={buttonClass("primary", "md", "mt-8")}>
        {t("home")}
      </Link>
    </Container>
  );
}
