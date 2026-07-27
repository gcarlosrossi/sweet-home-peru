import { Helmet } from 'react-helmet-async';

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  schema?: Record<string, unknown>;
}

const SITE_URL = 'https://www.sweethomeperu.com';

/**
 * Componente reutilizable de SEO técnico por página: título, meta description,
 * canonical, Open Graph, Twitter Cards y datos estructurados (schema.org).
 */
export function Seo({ title, description, path = '/', image = '/og-cover.jpg', schema }: SeoProps) {
  const url = `${SITE_URL}${path}`;
  const fullTitle = `${title} | Sweet Home Perú`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {schema ? (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      ) : null}
    </Helmet>
  );
}
