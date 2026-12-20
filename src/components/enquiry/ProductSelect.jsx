"use client";

import { useMemo } from "react";

import { Field, Select } from "@/components/ui/Field";

/** Product picker grouped by category. */
export function ProductSelect({ products, value, onChange, label }) {
  const groups = useMemo(() => {
    const out = new Map();
    for (const p of products) out.set(p.category, [...(out.get(p.category) ?? []), p]);
    return [...out.entries()];
  }, [products]);
  return (
    <Field label={label}>
      <Select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Choose a product</option>
        {groups.map(([cat, list]) => (
          <optgroup key={cat} label={cat}>
            {list.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name}
              </option>
            ))}
          </optgroup>
        ))}
      </Select>
    </Field>
  );
}
