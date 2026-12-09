/*
 * Email address and phone number, kept out of the prerendered HTML and out of
 * the JS bundle as plain strings, so simple scrapers that grep pages or
 * scripts for addresses and numbers find nothing.
 *
 * The parts are joined only in the browser. Arrays + join() on purpose: the
 * minifier folds 'a' + 'b' into 'ab' at build time, but leaves join() alone.
 * The prerender runs without `window`, so it gets null and the page shows the
 * no-JavaScript note instead.
 */

export interface ContactDetails {
  email: string;
  phone: string; // for tel:
  phoneDisplay: string;
}

const USER = ['in', 'fo'];
const DOMAIN = ['alexandru', 'burtea', '.', 'nl'];
const PHONE = ['+', '31', '6', '844', '919', '49'];

export function contactDetails(): ContactDetails | null {
  if (typeof window === 'undefined') return null;
  const [plus, country, mobile, ...rest] = PHONE;
  return {
    email: [USER.join(''), DOMAIN.join('')].join('@'),
    phone: PHONE.join(''),
    phoneDisplay: [plus + country, mobile, rest.join('')].join(' '),
  };
}
