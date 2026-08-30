import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/icons/Icon";

export type Crumb = { name: string; path: string };

/** Visual breadcrumb trail. Pair with `breadcrumbSchema` for the JSON-LD. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-ink-500">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-ink-700">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.path} className="hover:text-brand-700">
                    {item.name}
                  </Link>
                  <Icon name="arrow-right" size={14} className="text-ink-300" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
