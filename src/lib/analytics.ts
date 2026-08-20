/**
 * Analytics abstraction. Every call-site fires a named event through here
 * instead of talking to a vendor SDK directly — wiring up Google Analytics
 * (or any other tool) later is a one-file change, not a site-wide rewrite.
 *
 * No analytics ID is configured yet. Events are logged to the console in
 * development so the funnel can be verified before a real vendor is wired in.
 */

export type AnalyticsEvent =
  | "whatsapp_click"
  | "phone_click"
  | "lead_form_opened"
  | "lead_form_submitted"
  | "project_viewed"
  | "cta_clicked"
  | "contact_page_viewed";

export interface AnalyticsPayload {
  [key: string]: string | number | boolean | undefined;
}

type AnalyticsSink = (event: AnalyticsEvent, payload?: AnalyticsPayload) => void;

const sinks: AnalyticsSink[] = [
  (event, payload) => {
    if (import.meta.env.DEV) {
      console.info(`[analytics] ${event}`, payload ?? {});
    }
  },
];

export function trackEvent(event: AnalyticsEvent, payload?: AnalyticsPayload) {
  for (const sink of sinks) sink(event, payload);
}

/** Register an additional destination (e.g. a GA4/gtag bridge) once one exists. */
export function registerAnalyticsSink(sink: AnalyticsSink) {
  sinks.push(sink);
}
