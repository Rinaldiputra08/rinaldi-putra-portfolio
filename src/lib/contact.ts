import { profile } from '../data/profile';
import { useTranslations, type Lang } from '../i18n/ui';

/**
 * WhatsApp link with a pre-filled first message in the visitor's language.
 */
export function whatsappUrl(lang: Lang): string {
  const message = useTranslations(lang)('contact.waMessage').replace('{name}', profile.shortName);

  return `https://wa.me/${profile.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * mailto link with a pre-filled subject in the visitor's language.
 */
export function mailtoUrl(lang: Lang): string {
  const subject = useTranslations(lang)('contact.mailSubject');

  return `mailto:${profile.contact.email}?subject=${encodeURIComponent(subject)}`;
}
