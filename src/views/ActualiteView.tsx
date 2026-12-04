import { Shell } from '@/components/Shell';
import { ComingSoon, PageHero } from '@/components/blocks';
import { getDictionary } from '@/content';
import type { Locale } from '@/lib/i18n';

export function ActualiteView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.actualite;

  return (
    <Shell locale={locale} current="actualite">
      <PageHero
        locale={locale}
        dict={dict}
        current={dict.nav.actualite}
        title={t.hero.title}
        lead={t.hero.lead}
      />
      <section>
        <div className="conteneur section">
          <ComingSoon locale={locale} dict={dict} />
        </div>
      </section>
    </Shell>
  );
}
