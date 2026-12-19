import type {GalleryCategory, GalleryItem} from '../data/siteData';

export interface QuoteFormValues {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  description: string;
}

export type QuoteFormErrors = Partial<Record<keyof QuoteFormValues | 'photo', string>>;

export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
export const ALLOWED_PHOTO_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!digits || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number (at least 10 digits).';
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select the service you need.';
  }

  if (!values.location.trim() || values.location.trim().length < 3) {
    errors.location = 'Please provide the project city or address.';
  }

  if (!values.description.trim() || values.description.trim().length < 10) {
    errors.description = 'Please share a brief description of your project (10+ characters).';
  }

  return errors;
}

export function validatePhotoFile(file: {type: string; size: number; name: string}): string | null {
  if (!ALLOWED_PHOTO_TYPES.has(file.type.toLowerCase())) {
    return 'Please choose a JPG, PNG, WebP, or HEIC image file.';
  }
  if (file.size > MAX_PHOTO_BYTES) {
    return 'Please choose an image smaller than 10 MB.';
  }
  return null;
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function buildQuoteSummaryText(
  values: QuoteFormValues,
  photoFileName?: string | null,
): string {
  const lines = [
    'Estimate Request — RL Junk Removal',
    '-----------------------------------',
    `Full Name: ${values.fullName.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `Service Required: ${values.service.trim()}`,
    `Project Location: ${values.location.trim()}`,
    '',
    'Project Description:',
    values.description.trim(),
  ];

  if (photoFileName) {
    lines.push('');
    lines.push(`Selected Photo to Attach Manually: ${photoFileName}`);
  }

  return lines.join('\n');
}

export function buildMailtoHref(
  recipientEmail: string,
  values: QuoteFormValues,
  photoFileName?: string | null,
): string {
  const subject = `Quote Request: ${values.service.trim()} — ${values.location.trim()}`;
  const body = buildQuoteSummaryText(values, photoFileName);
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function filterGalleryItems(
  items: GalleryItem[],
  category: GalleryCategory,
): GalleryItem[] {
  if (category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function mapServiceToFormOption(serviceTitle: string): string {
  if (serviceTitle === 'Seasonal Services') {
    return 'Seasonal Services (Christmas Lights)';
  }
  return serviceTitle;
}
