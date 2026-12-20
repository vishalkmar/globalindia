import { describe, expect, it } from "vitest";

import { whatsappLink } from "@/lib/enquiries/whatsapp";

describe("whatsappLink", () => {
  it("writes the enquiry into the message, safely encoded", () => {
    const url = new URL(
      whatsappLink("+91 98100-12345", { name: " Ravi ", phone: "98111 22233", product: "SLES 70%", message: "2 drums & COA?\nDelhi" }),
    );
    expect(url.origin + url.pathname).toBe("https://wa.me/919810012345");
    expect([...url.searchParams.keys()]).toEqual(["text"]);
    expect(url.searchParams.get("text")).toBe(
      "New enquiry from the website\n\nName: Ravi\nPhone: 98111 22233\nProduct: SLES 70%\n\n2 drums & COA?\nDelhi",
    );
  });
  it("leaves the product line out when none is chosen", () => {
    expect(decodeURIComponent(whatsappLink("911", { name: "A", phone: "1", message: "Hi" }))).not.toContain("Product:");
  });
});
