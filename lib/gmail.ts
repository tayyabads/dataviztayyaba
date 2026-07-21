const CONTACT_EMAIL = "ktayyaba0909@gmail.com";

/**
 * mailto: links only work if the visitor's browser has a default mail
 * app registered, which many don't — opening Gmail's web compose
 * directly works for anyone with a browser, no app required.
 */
export function gmailComposeUrl({
  subject,
  body,
}: {
  subject?: string;
  body?: string;
} = {}) {
  const params = new URLSearchParams({ view: "cm", fs: "1", to: CONTACT_EMAIL });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}
