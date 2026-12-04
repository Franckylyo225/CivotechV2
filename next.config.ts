import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,

  images: {
    /*
      Les logos clients peuvent arriver en SVG. next/image les refuse par
      défaut, un SVG pouvant embarquer du script. Ceux-ci sont nos propres
      fichiers, déposés dans `public/`, et la politique ci-dessous les prive
      de tout script au service : c'est le réglage documenté par Next.
    */
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  async redirects() {
    return [
      // Racine -> version française (langue par défaut).
      { source: '/', destination: '/fr', permanent: false },

      // [À VALIDER — V7] Redirections 301 des anciennes URL WordPress.
      // Les chemins exacts de civotechgroup.com restent à relever avant mise en ligne ;
      // ceux-ci couvrent le schéma /index.php/... observé sur l'ancien site.
      { source: '/index.php', destination: '/fr', permanent: true },
      { source: '/index.php/:path*', destination: '/fr', permanent: true },
    ];
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};

export default nextConfig;
