"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

const TORAN_SIZES = ["3 Feet", "4 Feet", "6 Feet", "8 Feet", "10 Feet"];
const LATKAN_SIZES = ["3 Feet", "5 Feet"];
const QUANTITIES = ["400–500 Pieces", "500–1,000 Pieces", "1,000–3,000 Pieces", "3,000+ Pieces"];

type FormState = "idle" | "submitting" | "success" | "error";

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [productInterest, setProductInterest] = useState("Toran");
  const [toranSizes, setToranSizes] = useState<string[]>([]);
  const [latkanSizes, setLatkanSizes] = useState<string[]>([]);
  const [startedAt, setStartedAt] = useState<number>(0);
  const requestedProduct = searchParams.get("product") || "";

  useEffect(() => {
    setStartedAt(Date.now());
    const normalizedProduct = requestedProduct.toLowerCase();
    if (normalizedProduct.includes("latkan")) {
      setProductInterest("Latkan");
      const matchingSize = LATKAN_SIZES.find((size) => normalizedProduct.includes(size.toLowerCase()));
      if (matchingSize) setLatkanSizes([matchingSize]);
    } else if (normalizedProduct.includes("toran")) {
      setProductInterest("Toran");
      const matchingSize = TORAN_SIZES.find((size) => normalizedProduct.includes(size.toLowerCase()));
      if (matchingSize) setToranSizes([matchingSize]);
    }
  }, [requestedProduct]);

  function toggleValue(value: string, values: string[], setter: (next: string[]) => void) {
    setter(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!formRef.current) return;
    setErrorMessage("");

    if ((productInterest === "Toran" || productInterest === "Both") && toranSizes.length === 0) {
      setStatus("error"); setErrorMessage("Please select at least one toran size."); return;
    }
    if ((productInterest === "Latkan" || productInterest === "Both") && latkanSizes.length === 0) {
      setStatus("error"); setErrorMessage("Please select at least one latkan size."); return;
    }

    const form = new FormData(formRef.current);
    const payload = {
      fullName: String(form.get("fullName") || ""),
      businessName: String(form.get("businessName") || ""),
      mobileNumber: String(form.get("mobileNumber") || ""),
      whatsappNumber: String(form.get("whatsappNumber") || ""),
      email: String(form.get("email") || ""),
      city: String(form.get("city") || ""),
      state: String(form.get("state") || ""),
      buyerType: String(form.get("buyerType") || ""),
      productInterest,
      toranSizes,
      latkanSizes,
      expectedOrderQuantity: String(form.get("expectedOrderQuantity") || ""),
      message: String(form.get("message") || ""),
      website: String(form.get("website") || ""),
      startedAt,
    };

    setStatus("submitting");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "We could not send your enquiry. Please call or WhatsApp our business.");
      }
      setStatus("success");
      formRef.current.reset();
      setProductInterest("Toran");
      setToranSizes([]);
      setLatkanSizes([]);
      setStartedAt(Date.now());
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again or contact us directly.");
    }
  }

  return (
    <div className="enquiry-form-shell">
      {status === "success" ? (
        <div className="form-success" role="status" aria-live="polite">
          <span className="success-mark" aria-hidden="true">✓</span>
          <p className="eyebrow">ENQUIRY RECEIVED</p>
          <h2>Thank you for contacting Vinita Enterprises.</h2>
          <p>Your wholesale enquiry has been received. We will contact you soon.</p>
          <button className="button button-outline" type="button" onClick={() => setStatus("idle")}>Send another enquiry</button>
        </div>
      ) : (
        <form className="enquiry-form" ref={formRef} onSubmit={handleSubmit}>
          <div className="form-section-heading">
            <span>01</span><div><h2>Business details</h2><p>Tell us how to reach you and your business.</p></div>
          </div>
          <div className="form-grid">
            <label className="form-field">Full Name <span>*</span><input name="fullName" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your full name" /></label>
            <label className="form-field">Business / Company Name <span>*</span><input name="businessName" autoComplete="organization" required minLength={2} maxLength={150} placeholder="Your business name" /></label>
            <label className="form-field">Mobile Number <span>*</span><input name="mobileNumber" type="tel" autoComplete="tel" required minLength={10} maxLength={20} pattern="[0-9+() .-]{10,20}" placeholder="Your mobile number" /></label>
            <label className="form-field">WhatsApp Number <span>*</span><input name="whatsappNumber" type="tel" required minLength={10} maxLength={20} pattern="[0-9+() .-]{10,20}" placeholder="WhatsApp contact number" /></label>
            <label className="form-field">Email Address <small>Optional</small><input name="email" type="email" autoComplete="email" maxLength={254} placeholder="name@business.com" /></label>
            <label className="form-field">City <span>*</span><input name="city" autoComplete="address-level2" required maxLength={100} placeholder="Your city" /></label>
            <label className="form-field">State <span>*</span><input name="state" autoComplete="address-level1" required maxLength={100} placeholder="Your state" /></label>
            <label className="form-field">Buyer Type <span>*</span>
              <select name="buyerType" required defaultValue=""><option value="" disabled>Select your business type</option><option>Wholesaler</option><option>Distributor</option><option>Bulk Trader</option><option>Decoration Products Business</option><option>Other Business Buyer</option></select>
            </label>
          </div>

          <div className="form-section-heading form-section-spaced">
            <span>02</span><div><h2>Product requirements</h2><p>Select the product categories and sizes you are interested in.</p></div>
          </div>
          <label className="form-field form-field-narrow">Product Interest <span>*</span>
            <select value={productInterest} onChange={(event) => setProductInterest(event.target.value)} required>
              <option value="Toran">Toran</option><option value="Latkan">Latkan</option><option value="Both">Both</option>
            </select>
          </label>

          {(productInterest === "Toran" || productInterest === "Both") && (
            <fieldset className="size-fieldset">
              <legend>Toran Size <span>*</span></legend>
              <div className="checkbox-grid">{TORAN_SIZES.map((size) => <label className="choice-chip" key={size}><input type="checkbox" checked={toranSizes.includes(size)} onChange={() => toggleValue(size, toranSizes, setToranSizes)} /><span>{size}</span></label>)}</div>
            </fieldset>
          )}
          {(productInterest === "Latkan" || productInterest === "Both") && (
            <fieldset className="size-fieldset">
              <legend>Latkan Size <span>*</span></legend>
              <div className="checkbox-grid">{LATKAN_SIZES.map((size) => <label className="choice-chip" key={size}><input type="checkbox" checked={latkanSizes.includes(size)} onChange={() => toggleValue(size, latkanSizes, setLatkanSizes)} /><span>{size}</span></label>)}</div>
            </fieldset>
          )}

          <label className="form-field form-field-narrow form-order-quantity">Expected Order Quantity <span>*</span>
            <select name="expectedOrderQuantity" required defaultValue=""><option value="" disabled>Select expected quantity</option>{QUANTITIES.map((quantity) => <option key={quantity}>{quantity}</option>)}</select>
          </label>
          <label className="form-field message-field">Message / Requirement Details <small>Optional</small><textarea name="message" rows={5} maxLength={2000} placeholder="Share your requirement, preferred mix, or any questions..." /></label>

          {/* Hidden honeypot field for basic automated-spam filtering. */}
          <div className="honeypot-field" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <p className="form-privacy-note">Your details are used only to respond to this wholesale enquiry.</p>
          {status === "error" && <p className="form-error" role="alert">{errorMessage}</p>}
          <button className="button button-primary form-submit" type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending Enquiry…" : "Submit Wholesale Enquiry"}<span aria-hidden="true">↗</span>
          </button>
          <p className="form-footnote">For wholesale buyers and bulk business enquiries only. Target order quantity: 400–500+ pieces.</p>
        </form>
      )}
    </div>
  );
}