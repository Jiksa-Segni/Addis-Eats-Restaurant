const PHONE_PATTERN = /^(?:251|0)?[79]\d{8}$/;

export function validateCheckout(values) {
  const errors = {};

  const name = values.name.trim();
  if (!name) errors.name = 'Please tell us your name.';
  else if (name.length < 2) errors.name = 'That name looks too short.';

  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) errors.phone = 'A phone number is required for the rider.';
  else if (!PHONE_PATTERN.test(digits)) {
    errors.phone = 'Use an Ethiopian mobile number, e.g. 0911 234 567.';
  }

  if (!values.area) errors.area = 'Choose the area we should deliver to.';

  if (values.instructions.length > 240) {
    errors.instructions = 'Please keep instructions under 240 characters.';
  }

  return errors;
}

export function validateSignIn(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.phone.trim()) errors.phone = 'Please enter your phone number.';
  else if (!PHONE_PATTERN.test(values.phone.replace(/\D/g, ''))) {
    errors.phone = 'Use an Ethiopian mobile number, e.g. 0911 234 567.';
  }
  return errors;
}
