"use client";

import React from "react";
import FormDialog from "@/components/common/FormDialog";
import EnquiryForm from "@/components/contact/EnquiryForm";
import { useMessages } from "@/i18n/LocaleProvider";
import { landingMessages } from "@/i18n/messages/landing";

interface BuyNowDialogProps {
  open: boolean;
  onClose: () => void;
  /** Changes on every open, so the form starts empty each time. */
  formKey: number;
}

/** "Buy now" pop-up: the shared enquiry form with a Product picker and a Message box. */
export default function BuyNowDialog({ open, onClose, formKey }: BuyNowDialogProps) {
  const t = useMessages(landingMessages).hero.buyDialog;

  return (
    <FormDialog open={open} onClose={onClose} title={t.title} description={t.description} closeLabel={t.close}>
      <EnquiryForm key={formKey} idPrefix="buy-now" product="biomedical-liquid-waste" withMessage />
    </FormDialog>
  );
}
