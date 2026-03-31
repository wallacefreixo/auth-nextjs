import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

type TLocale = (typeof routing.locales)[number];

function isValidLocale(locale: string | undefined): locale is TLocale {
  return routing.locales.includes(locale as TLocale);
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;

  const locale = isValidLocale(requestedLocale) ? requestedLocale : routing.defaultLocale;

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
