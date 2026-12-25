// Questionnaire submissions are emailed to this inbox through FormSubmit.
// The first live submission sends a confirmation email to this address.
// Open that email and confirm it before later inquiries will arrive.
export const INQUIRY_EMAIL = 'submission.firststep@gmail.com';
export const INQUIRY_ENDPOINT = `https://formsubmit.co/ajax/${INQUIRY_EMAIL}`;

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
