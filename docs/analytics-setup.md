# Analytics & conversion tracking setup

The site is wired for **Google Tag Manager**. Nothing loads until you set the env
vars — with them unset, `bun run build` produces zero analytics network calls.

## 1. Environment variables (Vercel → Project → Settings → Environment Variables)

Set for **Production** and **Preview**:

| Var | Example | Where to find it |
|---|---|---|
| `NEXT_PUBLIC_GTM_ID` | `GTM-XXXXXXX` | GTM → container → top-right container ID |
| `NEXT_PUBLIC_GA4_ID` | `G-XXXXXXXXXX` | GA4 → Admin → Data streams → your web stream |
| `NEXT_PUBLIC_GOOGLE_ADS_ID` | `AW-XXXXXXXXXX` | Google Ads → Goals → Conversions → your conversion → tag setup |
| `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL` | `abcDEF...` | same screen, the label after the `/` |

Only `NEXT_PUBLIC_GTM_ID` is read by the app directly (loads the GTM container).
The other three are for reference / for you to paste into GTM variables.

## 2. What the site pushes to `dataLayer`

| Event | Fires when |
|---|---|
| `generate_lead` | the lead form submits successfully (any page) |
| `click_phone` | any `tel:` CTA is clicked (hero, service pages, contact, sticky mobile bar) |
| `click_line` | any LINE CTA is clicked |
| `click_email` | the footer / contact email link is clicked |

## 3. GTM configuration

### Variables
- **GA4 Config** — Constant, value = `NEXT_PUBLIC_GA4_ID`.
- **Ads Conversion ID** — Constant, value = `NEXT_PUBLIC_GOOGLE_ADS_ID`.
- **Ads Conversion Label** — Constant, value = `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`.

### Triggers (all "Custom Event", event name matches exactly)
- `generate_lead`
- `click_phone`
- `click_line`
- `click_email`

### Tags
1. **GA4 Configuration** — Google tag, Measurement ID = GA4 Config variable,
   trigger = All Pages.
2. **GA4 event — generate_lead** — GA4 Event tag, event name `generate_lead`,
   trigger = `generate_lead`.
3. **GA4 event — click_phone / click_line / click_email** — one GA4 Event tag each,
   or a single tag with event name `{{Event}}` on a trigger group.
4. **Google Ads Conversion Linker** — trigger = All Pages.
5. **Google Ads Conversion Tracking** — Conversion ID + Label from the variables,
   trigger = `generate_lead`. This is the **primary conversion** to import into
   Google Ads as your bid target.
6. *(optional)* separate Ads conversions for `click_phone` / `click_line` if you
   want to bid on calls / LINE chats too — create the conversion actions in Ads
   first, then add tags here.

## 4. Verify

1. `bun run dev` with `NEXT_PUBLIC_GTM_ID` set in `.env.local`.
2. GTM → Preview → enter `http://localhost:3000`.
3. Submit the lead form → `generate_lead` appears in the Tag Assistant timeline and
   the GA4 event + Ads conversion tags fire.
4. Click the phone button, the LINE button, the footer email → the matching events
   fire once each.
5. GA4 → Admin → DebugView shows the events in real time.

## 5. Consent (TODO if targeting the EU)

No consent-mode / CMP is included. This is fine for Thailand-only traffic. If you
run Google Ads to EU/UK users you must add **Google Consent Mode v2** and a consent
banner before serving tags there.
