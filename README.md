# Heyflow GTM Event Listener

**Free Google Tag Manager listener for Heyflow funnel tracking.** It pushes a submit event for every step of your multi-step Heyflow flow and one `lead_submit`, so you can see where people drop off and track Heyflow leads in GA4, Google Ads and Meta.

![Heyflow GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/heyflow-gtm-listener/

---

## What it does

Heyflow fires its own window events (`heyflow-screen-view`, `heyflow-submit`). Heyflow only moves to the next screen after its own validation passes, so when a visitor moves forward out of a screen, that step was really submitted. The listener keeps its own history of the visitor's path and pushes:

```js
{
  event: 'vehicle_type_submit',   // <screen name>_submit, e.g. over-18 → over_18_submit
  funnel_step: 2,
  funnel_step_name: 'vehicle_type',
  page_path: '/'
}
{
  event: 'lead_submit',           // once per session, on heyflow-submit or a thank-you screen
  funnel_step: null,
  funnel_step_name: 'lead',
  page_path: '/'
}
```

Built-in safety:

- Back button, refresh and hash changes push nothing; only forward moves count
- Each step and the lead count once per session
- Junk events without Heyflow data are ignored
- One copy only when the tag fires twice
- Never sends what people type

## Install in 6 steps

1. In Heyflow: **Integrate → Analytics → Google Tag Manager**, add your container ID and publish the flow. Heyflow says an embedded flow can't be seen by the GTM on the parent page, so the tag must run in the container Heyflow loads.
2. **GTM → Tags → New → Custom HTML.** Paste [`heyflow-gtm-listener.html`](heyflow-gtm-listener.html). Trigger: **Initialization - All Pages**.
3. **Triggers → New → Custom Event**: `lead_submit` for leads, and `.*_submit$` with regex on (Event does not equal `lead_submit`) for funnel steps.
4. **Variables → New → Data Layer Variable**: `funnel_step`, `funnel_step_name`.
5. Fire your **GA4** `generate_lead`, **Google Ads conversion** or **Meta Pixel** `Lead` on lead_submit, and a GA4 event named `{{Event}}` on the step trigger.
6. **Preview**, run the flow in a private window, go back once, submit, then **Publish**.

## Files

| File | What it is |
|---|---|
| `heyflow-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `heyflow-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the pushes look like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/heyflow-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/heyflow-gtm-listener/#advanced

## Need more data? Advanced version

The **advanced version** (engine v1.3, built and tested on a live multi-step Heyflow funnel) adds each step's answers, your own event names per screen, a disqualify event, a lead value, hashed email, phone (from Heyflow's E.164 input), name and address, raw and hashed `fbp`/`fbc` with fallbacks, `gclid`/`gbraid`/`wbraid`, first- and last-touch UTM values, IP location, `transaction_id`, a ready-made `fb_custom` object for the Meta Pixel template and a unique `event_id`. Ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. Price on request:

- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Building funnels with another tool? See the [LeadsHook listener](https://mdniamul.com/gtm-event-listeners/leadshook-gtm-listener/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **No event:** GTM is only on your website. Connect the same container inside Heyflow and publish the flow.
- **A step is missing on a second test:** each step counts once per session. Test in a new private window.
- **Two lead events:** Heyflow's own Meta or Google Ads integration is still on, or an older tracking tag is live. Keep one.

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). Heyflow is a trademark of its owner. This project is not made by Heyflow.
