## Goal

Make **Email us** the primary contact action across the website, keep the website enquiry form as the secondary option, remove all visitor-facing WhatsApp actions and mentions, and replace the company phone number everywhere with **+62 813 1251 11** (`tel:+62813125111`).

The previous number **+628118797070** must not remain in any website content, links, metadata, or generated pages. The older **+62 857 2528 5059** number currently in `public/llm.html` will also be replaced.

## Changes

### 1. Central contact data and shared email actions

- Update `src/data/companyInfo.ts`:
  - Set `phone` to `+62 813 1251 11`.
  - Remove the `whatsapp` property.
  - Keep `email` as `export@dryfruits.biz`.
- Add a shared `EmailButton` component using the existing button system, with inline, full-width, and floating variants and an optional email subject.
- Adjust `src/components/CTAButton.tsx` so `mailto:` and `tel:` links do not force a new browser tab.
- Replace and then delete `src/components/WhatsAppButton.tsx` and `src/hooks/useWhatsApp.ts`.

### 2. Make email the main action across the website

- **Header:** change the primary desktop and mobile contact action to **Email us**, opening `mailto:export@dryfruits.biz`.
- **Home final CTA:** make **Email us** primary and **Request a Quote** the secondary form action; remove WhatsApp.
- **Contact page:** replace the hero's phone/WhatsApp action pair with **Email us** primary and **Use the enquiry form** secondary. Keep the new phone number as a call link, rename “Phone / WhatsApp” to “Phone,” and update the Quick Contact card to email and call actions only.
- **Mobile bottom navigation:** replace the WhatsApp tab with an **Email** tab using a mail icon and the existing 48px minimum touch target.
- **Global layout:** replace the floating WhatsApp button with the shared floating email action.
- **Product pages and sticky inquiry bar:** replace WhatsApp with email actions while keeping quote-form links available.
- **FAQ, Samples, Private Label, and Storage Guide pages:** replace WhatsApp prompts and buttons with email-first copy and actions, retaining the relevant enquiry forms as the next option.
- **Contact form error message:** direct visitors to `export@dryfruits.biz` instead of WhatsApp. Do not change form validation, submission delivery, hidden page/website fields, or UTM tracking.

### 3. Remove WhatsApp-specific styling and documentation

- Remove the WhatsApp button variant from `src/components/ui/button.tsx`.
- Remove WhatsApp color tokens from `src/index.css` and `tailwind.config.ts`; change any retained glow styling to use the primary brand color.
- Remove WhatsApp examples from the public `/design-system` page.
- Update `DESIGN.md` to document `EmailButton` instead of `WhatsAppButton` and remove obsolete WhatsApp design tokens.

### 4. Update analytics

- Update `src/lib/trackLeadEvents.ts` to remove the WhatsApp channel, URL matching, and `trackWhatsAppLead` helper.
- Keep email, phone, and successful form `qualify_lead` tracking unchanged.

### 5. Update public metadata and structured contact information

- Update `public/humans.txt`, `public/llms.txt`, and both the JSON-LD and visible contact section in `public/llm.html` with the new phone number and email-first contact details.
- Remove all WhatsApp contact mentions from those files.
- Organization and LocalBusiness structured data will inherit the new phone number from `companyInfo.ts`.
- Leave WhatsApp crawler user-agent names in `public/robots.txt` and the Cloudflare prerender worker unchanged; they identify crawlers and are not visitor contact options.

## Verification

- Search the project for `628118797070`, formatted variants of the old number, `6285725285059`, `wa.me`, and visitor-facing `WhatsApp` references; confirm only unrelated crawler identifiers remain.
- Check desktop and mobile pages in the browser: header, home CTA, contact page, product page, samples page, mobile navigation, and floating action.
- Confirm every **Email us** action uses `mailto:export@dryfruits.biz`, form actions still open the correct enquiry form, and every call link uses `tel:+62813125111`.
- Confirm no WhatsApp buttons or contact mentions are visible.
- Run the production static-site build and inspect generated HTML for the new contact details, ensuring the old numbers and WhatsApp contact links are absent.
