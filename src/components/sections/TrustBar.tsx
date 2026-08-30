import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/icons/Icon";
import { business } from "@/config/business";

export function TrustBar() {
  const t = useTranslations("home.hero.trust");
  const years = new Date().getFullYear() - business.foundingYear;

  const items = [
    t("registered"),
    t("experience", { years }),
    t("clients", { clients: business.clientsServed }),
    t("response"),
  ];

  return (
    <div className="border-y border-ink-100 bg-white">
      <Container className="py-4">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-sm text-ink-700 sm:justify-between">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Icon
                name="check"
                size={16}
                className="shrink-0 text-accent-600"
              />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
