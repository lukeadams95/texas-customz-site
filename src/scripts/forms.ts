// Form submission. Forms are front-end only for now.
//
// To deliver submissions (for example with Resend), add a server endpoint that
// receives the FormData and sends the email, then make `sendForm` POST to it:
//
//   const res = await fetch('/api/' + kind, { method: 'POST', body: data });
//   if (!res.ok) throw new Error(await res.text());
//
// Keep the Resend API key on the server (an Astro endpoint with an adapter,
// or a Netlify/Vercel/Cloudflare function). Never put it in this file.

export type FormKind = 'quote' | 'contact';

export async function sendForm(kind: FormKind, data: FormData): Promise<void> {
  if (import.meta.env.DEV) {
    console.info(`[${kind} form]`, Object.fromEntries(data.entries()));
  }
}
