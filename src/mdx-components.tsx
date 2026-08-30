import type { MDXComponents } from "mdx/types";

function Anchor({ href = "", ...props }: React.ComponentProps<"a">) {
  const external = /^https?:\/\//.test(String(href));
  return (
    <a
      href={String(href)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}

/** Element overrides for blog MDX. Most styling comes from `.prose` via `<Prose>`. */
export const mdxComponents: MDXComponents = {
  a: Anchor,
};

/** Next.js auto-loads this from `src/mdx-components.tsx` for imported `.mdx`. */
export function useMDXComponents(components: MDXComponents = {}): MDXComponents {
  return { ...mdxComponents, ...components };
}
