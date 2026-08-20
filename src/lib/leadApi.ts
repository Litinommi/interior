import type { EnquiryFormValues } from "./validation";

export interface LeadSubmissionResult {
  success: boolean;
}

/**
 * Mock submission layer. No backend exists yet — this logs the lead and
 * resolves as if it succeeded, so the form UI (loading/success/error states)
 * can be built and tested now. Swap the body for a real API/Formspree/
 * Netlify Forms call later; the EnquiryForm component doesn't need to change.
 */
export async function submitLead(data: EnquiryFormValues): Promise<LeadSubmissionResult> {
  if (data.company) {
    // Honeypot tripped — silently "succeed" without doing anything.
    return { success: true };
  }

  await new Promise((resolve) => setTimeout(resolve, 700));

  console.info("[leadApi] mock lead submission", data);

  return { success: true };
}
