/** Rules shared by the form on the page and the server that receives it. */
export const LIMITS = { name: 100, email: 200, phone: 30, message: 3000 };

export type ContactMessage = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactMessage, string>>;

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

export const readContact = (data: Record<string, unknown>): ContactMessage => ({
  name: text(data.name),
  email: text(data.email),
  phone: text(data.phone),
  message: text(data.message),
});

export const checkContact = (contact: ContactMessage): ContactErrors => {
  const errors: ContactErrors = {};

  if (!contact.name) errors.name = "Please enter your name.";
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(contact.email))
    errors.email = "Please enter a valid email address.";
  if (contact.phone && !/^[+()\-.\s\d]{6,}$/.test(contact.phone))
    errors.phone = "Please enter a valid phone number, or leave it empty.";
  if (!contact.message) errors.message = "Please write a short message.";

  (Object.keys(LIMITS) as (keyof ContactMessage)[]).forEach((field) => {
    if (contact[field].length > LIMITS[field])
      errors[field] = `Please keep this under ${LIMITS[field]} characters.`;
  });

  return errors;
};
