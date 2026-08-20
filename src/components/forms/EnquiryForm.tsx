import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  enquirySchema,
  enquiryDefaultValues,
  propertyTypeOptions,
  configurationOptions,
  interestOptions,
  budgetOptions,
  startOptions,
  type EnquiryFormValues,
} from "@/lib/validation";
import { submitLead } from "@/lib/leadApi";
import { trackEvent } from "@/lib/analytics";

const chipLabel =
  "cursor-pointer select-none rounded-full border border-line bg-warm-white px-4 py-2 text-sm text-charcoal transition-colors peer-checked:border-charcoal peer-checked:bg-charcoal peer-checked:text-warm-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-accent peer-focus-visible:outline-offset-2";

const inputClass =
  "w-full rounded-xl border border-line bg-warm-white px-4 py-3 text-sm text-ink placeholder:text-charcoal/40 focus:border-accent focus:outline-none";

function slugId(prefix: string, value: string) {
  return `${prefix}-${value.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function EnquiryForm({ context }: { context: string }) {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const openedFired = useRef(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: enquiryDefaultValues,
  });

  const whatsappSameAsPhone = watch("whatsappSameAsPhone");

  function handleFirstFocus() {
    if (!openedFired.current) {
      openedFired.current = true;
      trackEvent("lead_form_opened", { context });
    }
  }

  async function onSubmit(data: EnquiryFormValues) {
    setStatus("idle");
    try {
      const result = await submitLead(data);
      if (result.success) {
        trackEvent("lead_form_submitted", {
          context,
          propertyType: data.propertyType,
          budget: data.budget,
          expectedStart: data.expectedStart,
        });
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-line bg-warm-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-accent" aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl text-ink">Thank you — we've got it.</h3>
        <p className="mt-2 text-sm text-charcoal/70">
          We'll get back to you shortly to understand your requirement in more detail.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-medium text-accent hover:underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      onFocusCapture={handleFirstFocus}
      noValidate
      className="space-y-10"
    >
      {/* Honeypot — hidden from real visitors, catches naive bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <fieldset className="space-y-4">
        <legend className="text-xs font-medium uppercase tracking-[0.2em] text-wood-dark">
          Your details
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm text-charcoal/80">
              Name
            </label>
            <input id="name" type="text" autoComplete="name" className={inputClass} {...register("name")} />
            {errors.name && <p className="mt-1 text-xs text-accent-dark">{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm text-charcoal/80">
              Phone
            </label>
            <input id="phone" type="tel" autoComplete="tel" className={inputClass} {...register("phone")} />
            {errors.phone && <p className="mt-1 text-xs text-accent-dark">{errors.phone.message}</p>}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            id="whatsappSameAsPhone"
            type="checkbox"
            className="h-4 w-4 rounded border-line accent-accent"
            {...register("whatsappSameAsPhone")}
          />
          <label htmlFor="whatsappSameAsPhone" className="text-sm text-charcoal/80">
            WhatsApp number is the same as my phone number
          </label>
        </div>

        {!whatsappSameAsPhone && (
          <div>
            <label htmlFor="whatsapp" className="mb-1.5 block text-sm text-charcoal/80">
              WhatsApp number
            </label>
            <input id="whatsapp" type="tel" className={inputClass} {...register("whatsapp")} />
            {errors.whatsapp && <p className="mt-1 text-xs text-accent-dark">{errors.whatsapp.message}</p>}
          </div>
        )}
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-xs font-medium uppercase tracking-[0.2em] text-wood-dark">
          Your property
        </legend>

        <div>
          <p className="mb-2 text-sm text-charcoal/80">Property type</p>
          <div className="flex flex-wrap gap-2">
            {propertyTypeOptions.map((option) => {
              const id = slugId("propertyType", option);
              return (
                <span key={option}>
                  <input
                    id={id}
                    type="radio"
                    value={option}
                    className="peer sr-only"
                    {...register("propertyType")}
                  />
                  <label htmlFor={id} className={chipLabel}>
                    {option}
                  </label>
                </span>
              );
            })}
          </div>
          {errors.propertyType && (
            <p className="mt-1 text-xs text-accent-dark">{errors.propertyType.message}</p>
          )}
        </div>

        <div>
          <p className="mb-2 text-sm text-charcoal/80">Configuration</p>
          <div className="flex flex-wrap gap-2">
            {configurationOptions.map((option) => {
              const id = slugId("configuration", option);
              return (
                <span key={option}>
                  <input
                    id={id}
                    type="radio"
                    value={option}
                    className="peer sr-only"
                    {...register("configuration")}
                  />
                  <label htmlFor={id} className={chipLabel}>
                    {option}
                  </label>
                </span>
              );
            })}
          </div>
          {errors.configuration && (
            <p className="mt-1 text-xs text-accent-dark">{errors.configuration.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="location" className="mb-1.5 block text-sm text-charcoal/80">
            Location
          </label>
          <input
            id="location"
            type="text"
            placeholder="Locality, City"
            className={inputClass}
            {...register("location")}
          />
          {errors.location && <p className="mt-1 text-xs text-accent-dark">{errors.location.message}</p>}
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-xs font-medium uppercase tracking-[0.2em] text-wood-dark">
          Your requirement
        </legend>

        <div>
          <p className="mb-2 text-sm text-charcoal/80">Interested in</p>
          <div className="flex flex-wrap gap-2">
            {interestOptions.map((option) => {
              const id = slugId("interest", option);
              return (
                <span key={option}>
                  <input
                    id={id}
                    type="checkbox"
                    value={option}
                    className="peer sr-only"
                    {...register("interestedIn")}
                  />
                  <label htmlFor={id} className={chipLabel}>
                    {option}
                  </label>
                </span>
              );
            })}
          </div>
          {errors.interestedIn && (
            <p className="mt-1 text-xs text-accent-dark">{errors.interestedIn.message}</p>
          )}
        </div>

        <div>
          <p className="mb-2 text-sm text-charcoal/80">Approximate budget</p>
          <div className="flex flex-wrap gap-2">
            {budgetOptions.map((option) => {
              const id = slugId("budget", option);
              return (
                <span key={option}>
                  <input
                    id={id}
                    type="radio"
                    value={option}
                    className="peer sr-only"
                    {...register("budget")}
                  />
                  <label htmlFor={id} className={chipLabel}>
                    {option}
                  </label>
                </span>
              );
            })}
          </div>
          {errors.budget && <p className="mt-1 text-xs text-accent-dark">{errors.budget.message}</p>}
        </div>

        <div>
          <p className="mb-2 text-sm text-charcoal/80">Expected start</p>
          <div className="flex flex-wrap gap-2">
            {startOptions.map((option) => {
              const id = slugId("start", option);
              return (
                <span key={option}>
                  <input
                    id={id}
                    type="radio"
                    value={option}
                    className="peer sr-only"
                    {...register("expectedStart")}
                  />
                  <label htmlFor={id} className={chipLabel}>
                    {option}
                  </label>
                </span>
              );
            })}
          </div>
          {errors.expectedStart && (
            <p className="mt-1 text-xs text-accent-dark">{errors.expectedStart.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm text-charcoal/80">
            Message <span className="text-charcoal/40">(optional)</span>
          </label>
          <textarea
            id="message"
            rows={4}
            className={inputClass}
            placeholder="Tell us anything else that would help us understand your project."
            {...register("message")}
          />
          {errors.message && <p className="mt-1 text-xs text-accent-dark">{errors.message.message}</p>}
        </div>
      </fieldset>

      {status === "error" && (
        <p role="alert" className="text-sm text-accent-dark">
          Something went wrong sending your enquiry. Please try again, or reach us directly on
          WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-8 py-4 text-sm font-medium text-warm-white transition-colors hover:bg-ink disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {isSubmitting ? "Sending..." : "Start Your Project"}
      </button>
    </form>
  );
}
