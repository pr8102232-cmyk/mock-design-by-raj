// Production setup: replace the empty string with your approved HTTPS or
// same-origin API endpoint to receive inquiry JSON POST requests.
// Leaving this empty keeps the questionnaire in safe preview mode.
export const INQUIRY_ENDPOINT = '';

export const BRAND_NAME = 'Designs by RAJ';
export const ASSET_BASE = `${import.meta.env.BASE_URL}assets`;

export const CONTACT = {
  locationLabel: 'Charlotte, NC 28277',
  locationUrl: 'https://www.google.com/maps/search/?api=1&query=Charlotte%2C%20NC%2028277',
  phoneLabel: '(980) 253-9070',
  phoneHref: 'tel:+19802539070',
};

export const INSTAGRAM = {
  handle: '@designsbyrajal',
  url: 'https://www.instagram.com/designsbyrajal/',
};

export const CREDIT = {
  label: 'Created & maintained by',
  name: 'Fuzz Valley',
  url: 'https://fuzzvalley.com/',
};
