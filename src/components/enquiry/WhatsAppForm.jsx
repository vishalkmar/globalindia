"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { WhatsAppIcon } from "@/components/site/icons";
import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Field";
import { readBasket } from "@/lib/client/quoteBasket";
import { whatsappLink } from "@/lib/enquiries/whatsapp";

import { ProductSelect } from "./ProductSelect";

const DOC_TEXT = {
  COA: "the COA (certificate of analysis)",
  SDS: "the SDS (safety data sheet)",
  TDS: "the TDS (technical data sheet)",
};

function Form({ products, number, phone, initialProduct, initialMessage }) {
  const [values, setValues] = useState({ name: "", phone: "", product: initialProduct, message: initialMessage });
  const [errors, setErrors] = useState({});
  const [sentLink, setSentLink] = useState("");

  const set = (key) => (value) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const onInput = (key) => (e) => set(key)(e.target.value);

  function onSubmit(e) {
    e.preventDefault();
    const found = {};
    if (values.name.trim().length < 2) found.name = "Enter your name.";
    const digits = values.phone.replace(/\D/g, "").length;
    if (digits < 10 || digits > 15) found.phone = "Enter a phone number with at least 10 digits.";
    if (!values.message.trim()) found.message = "Write what you need.";
    setErrors(found);
    if (Object.keys(found).length) return;

    const link = whatsappLink(number, {
      ...values,
      product: products.find((p) => p.slug === values.product)?.name,
    });
    setSentLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <form noValidate onSubmit={onSubmit} className="gi-contact-form flex flex-col gap-5" aria-label="Contact us">
      <div className="gi-contact-form-heading">
        <h3>Send us a message</h3>
        <p>Fill this in and WhatsApp opens with your message ready. Just press send.</p>
      </div>
      <div className="gi-contact-field-group grid gap-4 sm:grid-cols-2">
        <Field label="Your name" required error={errors.name}>
          <Input
            value={values.name}
            onChange={onInput("name")}
            placeholder="Your full name"
            autoComplete="name"
            maxLength={80}
          />
        </Field>
        <Field label="Phone" required error={errors.phone}>
          <Input
            type="tel"
            inputMode="tel"
            value={values.phone}
            onChange={onInput("phone")}
            placeholder="e.g. 98100 12345"
            autoComplete="tel"
            maxLength={20}
          />
        </Field>
        <div className="sm:col-span-2">
          <ProductSelect
            products={products}
            label="Product (optional)"
            value={values.product}
            onChange={set("product")}
          />
        </div>
        <div className="sm:col-span-2">
          <Field label="Message" required error={errors.message}>
            <Textarea
              rows={5}
              value={values.message}
              onChange={onInput("message")}
              placeholder="Quantity, grade, delivery city or any question."
              maxLength={1000}
            />
          </Field>
        </div>
      </div>
      {number ? (
        <div>
          <Button type="submit" size="lg">
            <WhatsAppIcon className="size-5" /> Send on WhatsApp
          </Button>
        </div>
      ) : (
        <p className="text-ink">WhatsApp is not available right now. Please call us{phone ? ` on ${phone}` : ""}.</p>
      )}
      <p className="text-[0.8125rem] text-muted" role="status">
        {sentLink ? (
          <>
            WhatsApp did not open?{" "}
            <a
              href={sentLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline underline-offset-2"
            >
              Open it here
            </a>
            .
          </>
        ) : (
          "Your details go only into the WhatsApp message. This website does not store them."
        )}
      </p>
    </form>
  );
}

/**
 * The one public contact form: it opens WhatsApp with the message written out (owner's choice, Dec 2026).
 * Prefilled from ?product=, ?doc= and the "Add to quote" list.
 * @param {{ products: { slug: string, name: string, category: string }[], number: string, phone?: string }} props
 */
export function WhatsAppForm({ products, number, phone }) {
  const params = useSearchParams();
  const asked = (params.get("product") ?? "").slice(0, 80);
  const doc = DOC_TEXT[params.get("doc")];
  const [basket, setBasket] = useState(null);

  useEffect(() => {
    let live = true;
    readBasket({ fresh: true })
      .then((items) => live && setBasket(items))
      .catch(() => live && setBasket([]));
    return () => {
      live = false;
    };
  }, []);

  if (basket === null) return <p className="p-8 text-sm text-muted">Loading the form…</p>;

  const bySlug = new Map(products.map((p) => [p.slug, p]));
  const known = bySlug.get(asked);
  const list = [...new Set([known?.slug, ...basket])].filter((s) => bySlug.has(s));
  let message = "";
  if (known && doc) message = `Please send ${doc} for ${known.name}.`;
  else if (list.length > 1)
    message = `Please quote for:\n${list.map((s, i) => `${i + 1}. ${bySlug.get(s).name}`).join("\n")}`;
  else if (asked && !known) message = `I am looking for: ${asked}`;

  return (
    <div className="gi-contact-form-card" id="contact">
      <div className="gi-contact-panel">
        <Form
          key={`${asked}|${doc}|${list.join()}`}
          products={products}
          number={number}
          phone={phone}
          initialProduct={known?.slug ?? (list.length === 1 ? list[0] : "")}
          initialMessage={message}
        />
      </div>
    </div>
  );
}
