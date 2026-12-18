export const LOCALE = "en-US";

/**
 * @param {{ toLocaleString(locale: string) => string }} v
 * @returns {string}
 */
export function toLocale(v) {
    return v.toLocaleString(LOCALE);
};