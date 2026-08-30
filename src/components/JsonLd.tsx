/** Renders one or more JSON-LD objects as a single <script> tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  const payload = Array.isArray(data) ? data : [data];
  return (
    <script
      type="application/ld+json"
      // JSON-LD is static, server-rendered data — safe to inject.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
