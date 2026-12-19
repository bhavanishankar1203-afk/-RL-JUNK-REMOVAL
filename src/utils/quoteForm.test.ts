import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  buildQuoteSummaryText,
  filterGalleryItems,
  formatFileSize,
  mapServiceToFormOption,
  validatePhotoFile,
  validateQuoteForm,
  type QuoteFormValues,
} from './quoteForm';
import type {GalleryItem} from '../data/siteData';

const validValues: QuoteFormValues = {
  fullName: 'Sam Miller',
  phone: '865-555-0192',
  email: 'sam.miller@example.com',
  service: 'Junk Removal',
  location: 'Maryville, TN',
  description: 'Need a few pieces of old garage furniture hauled away this week.',
};

test('validateQuoteForm returns empty errors for valid submission', () => {
  assert.deepEqual(validateQuoteForm(validValues), {});
});

test('validateQuoteForm reports errors for empty fields', () => {
  const errors = validateQuoteForm({
    fullName: '',
    phone: '123',
    email: 'invalid-email',
    service: '',
    location: 'TN',
    description: 'short',
  });
  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.email);
  assert.ok(errors.service);
  assert.ok(errors.location);
  assert.ok(errors.description);
});

test('validatePhotoFile enforces mime type and 10 MB limit', () => {
  assert.equal(validatePhotoFile({type: 'image/jpeg', size: 1024, name: 'shed.jpg'}), null);
  assert.equal(
    validatePhotoFile({type: 'application/pdf', size: 1024, name: 'doc.pdf'}),
    'Please choose a JPG, PNG, WebP, or HEIC image file.',
  );
  assert.equal(
    validatePhotoFile({type: 'image/png', size: 11 * 1024 * 1024, name: 'huge.png'}),
    'Please choose an image smaller than 10 MB.',
  );
});

test('formatFileSize formats bytes, KB, and MB cleanly', () => {
  assert.equal(formatFileSize(512), '512 B');
  assert.equal(formatFileSize(2048), '2.0 KB');
  assert.equal(formatFileSize(3 * 1024 * 1024), '3.0 MB');
});

test('buildQuoteSummaryText includes photo reminder only when provided', () => {
  const withoutPhoto = buildQuoteSummaryText(validValues);
  assert.match(withoutPhoto, /Sam Miller/);
  assert.doesNotMatch(withoutPhoto, /Selected Photo to Attach Manually/);

  const withPhoto = buildQuoteSummaryText(validValues, 'garage.jpg');
  assert.match(withPhoto, /Selected Photo to Attach Manually: garage\.jpg/);
});

test('buildMailtoHref encodes recipient, subject, and body properly', () => {
  const href = buildMailtoHref('raycarr@rljunk.com', validValues, 'yard.jpg');
  assert.ok(href.startsWith('mailto:raycarr@rljunk.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Junk Removal')));
  assert.ok(href.includes(encodeURIComponent('Maryville, TN')));
  assert.ok(href.includes(encodeURIComponent('yard.jpg')));
});

test('filterGalleryItems returns all items or exact category matches', () => {
  const sample: GalleryItem[] = [
    {
      id: '1',
      title: 'A',
      category: 'Junk Removal',
      caption: 'c',
      image: '/a.jpg',
      imageAlt: 'a',
      objectPosition: 'object-center',
      span: 'standard',
    },
    {
      id: '2',
      title: 'B',
      category: 'Landscaping',
      caption: 'c',
      image: '/b.jpg',
      imageAlt: 'b',
      objectPosition: 'object-center',
      span: 'standard',
    },
  ];
  assert.equal(filterGalleryItems(sample, 'All').length, 2);
  assert.equal(filterGalleryItems(sample, 'Landscaping').length, 1);
  assert.equal(filterGalleryItems(sample, 'Seasonal').length, 0);
});

test('mapServiceToFormOption normalizes Seasonal Services', () => {
  assert.equal(mapServiceToFormOption('Seasonal Services'), 'Seasonal Services (Christmas Lights)');
  assert.equal(mapServiceToFormOption('Jobsite Cleanup'), 'Jobsite Cleanup');
});
