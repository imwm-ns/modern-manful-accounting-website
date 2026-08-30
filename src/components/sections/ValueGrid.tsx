import { useTranslations } from "next-intl";
import { Icon, type IconName } from "@/components/icons/Icon";

type Value = { title: string; description: string };

const icons: IconName[] = ["shield", "check", "users", "chart"];

export function ValueGrid() {
  const t = useTranslations("about");
  const values = t.raw("values") as Value[];

  return (
    <div>
      <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">
        {t("valuesTitle")}
      </h2>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2">
        {values.map((value, i) => (
          <li
            key={value.title}
            className="rounded-card border border-ink-100 bg-white p-6 shadow-card"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <Icon name={icons[i % icons.length]} size={20} />
            </span>
            <p className="mt-4 font-semibold text-ink-900">{value.title}</p>
            <p className="mt-2 text-sm text-ink-700">{value.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
