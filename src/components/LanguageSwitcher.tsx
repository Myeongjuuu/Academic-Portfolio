import { locales, localeNames } from '../config/site';
import { ui } from '../config/ui';
import { getLocale, alternateHref, t } from '../i18n';

/**
 * Links to the current page in each of the other languages. Renders nothing
 * when the site is published in a single language.
 *
 * These are ordinary links, not a client-side toggle, because each language is
 * a separate prerendered page — so the right language is served to search
 * engines and to readers without JavaScript.
 */
export function LanguageSwitcher({
  isProjectPage = false,
  projectSlug,
}: { isProjectPage?: boolean; projectSlug?: string }) {
  if (locales.length < 2) return null;
  const current = getLocale();

  return (
    <div className="lang-switcher" role="group" aria-label={t(ui.languageLabel)}>
      {locales.map(locale => (
        locale === current ? (
          <span key={locale} className="lang-option lang-option--active" aria-current="true">
            {localeNames[locale]}
          </span>
        ) : (
          <a
            key={locale}
            className="lang-option"
            href={alternateHref(locale, isProjectPage, projectSlug)}
            lang={locale}
          >
            {localeNames[locale]}
          </a>
        )
      ))}
    </div>
  );
}
