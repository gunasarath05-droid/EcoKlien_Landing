"use client";

import React, { useState } from "react";
import { LuArrowUpRight, LuChevronDown } from "react-icons/lu";
import { dealerProductValues, type DealerProductValue } from "@/data/contact";
import { useLocale, useMessages } from "@/i18n/LocaleProvider";
import { contactMessages } from "@/i18n/messages/contact";
import { inputClass, labelClass, submitButtonClass } from "./formStyles";
import FormSuccess from "./FormSuccess";
import PhoneField, { emptyPhone, isPhoneInvalid } from "./PhoneField";

/** Products a buyer can ask about ("all" is only meaningful for dealers). */
const productOptions = dealerProductValues.filter((value) => value !== "all");

interface EnquiryFormProps {
  idPrefix?: string;
  /** Show a Product picker first, starting on this product (used by the Buy now pop-up). */
  product?: Exclude<DealerProductValue, "all">;
  /** Show an optional Message box. */
  withMessage?: boolean;
  /** Make the phone number mandatory (the brochure form asks for it). */
  phoneRequired?: boolean;
  /** Replace the default thank-you text, e.g. for the brochure download. */
  success?: { title: string; message: string; action?: React.ReactNode };
  /** Called after a valid submit instead of showing the thank-you box (e.g. to go to /thank-you). */
  onSubmitted?: () => void;
}

/**
 * The enquiry form (name, optional company, email, optional phone with country code), shared by
 * the Contact and About pages and the landing page's Buy now pop-up so all ask for the same details.
 */
export default function EnquiryForm({
  idPrefix = "enquiry",
  product,
  withMessage,
  phoneRequired,
  success,
  onSubmitted,
}: EnquiryFormProps) {
  const emptyForm = { product: product ?? "", name: "", company: "", email: "", phone: emptyPhone, message: "" };
  const t = useMessages(contactMessages);
  const { enquiry } = t;
  const { locale } = useLocale();
  const [formData, setFormData] = useState(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [validateSignal, setValidateSignal] = useState(0);
  const id = (field: string) => `${idPrefix}-${field}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isPhoneInvalid(formData.phone)) {
      setValidateSignal((n) => n + 1);
      document.getElementById(id("phone"))?.focus();
      return;
    }
    if (onSubmitted) onSubmitted();
    else setSubmitted(true);
  };

  if (submitted) {
    return (
      <FormSuccess
        title={success?.title ?? enquiry.successTitle}
        message={success?.message ?? enquiry.successMessage}
        action={success?.action}
        resetLabel={enquiry.successReset}
        onReset={() => {
          setSubmitted(false);
          setFormData(emptyForm);
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {product && (
        <div>
          <label htmlFor={id("product")} className={labelClass}>
            {enquiry.product}*
          </label>
          <div className="relative">
            <select
              id={id("product")}
              required
              value={formData.product}
              onChange={(e) => setFormData({ ...formData, product: e.target.value })}
              className={`${inputClass} appearance-none pe-10 cursor-pointer`}
            >
              {productOptions.map((value) => (
                <option key={value} value={value}>
                  {t.dealer.products[value]}
                </option>
              ))}
            </select>
            <LuChevronDown className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#738479]" />
          </div>
        </div>
      )}

      <div>
        <label htmlFor={id("name")} className={labelClass}>
          {enquiry.name}*
        </label>
        <input
          id={id("name")}
          type="text"
          required
          autoComplete="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder={enquiry.namePlaceholder}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={id("company")} className={labelClass}>
          {enquiry.company}
        </label>
        <input
          id={id("company")}
          type="text"
          autoComplete="organization"
          value={formData.company}
          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
          placeholder={enquiry.companyPlaceholder}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor={id("email")} className={labelClass}>
          {enquiry.email}*
        </label>
        <input
          id={id("email")}
          type="email"
          required
          autoComplete="email"
          dir="ltr"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder={enquiry.emailPlaceholder}
          className={`${inputClass} rtl:text-right`}
        />
      </div>

      <PhoneField
        id={id("phone")}
        label={enquiry.phone}
        required={phoneRequired}
        requiredMark="*"
        value={formData.phone}
        onChange={(phone) => setFormData((prev) => ({ ...prev, phone }))}
        placeholder={enquiry.phonePlaceholder}
        countryLabel={t.countryCode}
        invalidMessage={t.phoneInvalid}
        validateSignal={validateSignal}
        locale={locale}
      />

      {withMessage && (
        <div>
          <label htmlFor={id("message")} className={labelClass}>
            {enquiry.message}
          </label>
          <textarea
            id={id("message")}
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder={enquiry.messagePlaceholder}
            className={`${inputClass} h-auto py-3 resize-y`}
          />
        </div>
      )}

      <div className="flex items-center justify-between pt-2">
        <span className="text-[12px] text-[#78887F] font-normal">{t.requiredFields}</span>
        <button type="submit" className={submitButtonClass}>
          <span>{t.submit}</span>
          <LuArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}
