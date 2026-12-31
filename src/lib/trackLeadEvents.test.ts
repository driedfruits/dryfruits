import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { initLeadTracking, trackFormLead } from "./trackLeadEvents";

describe("email-first lead tracking", () => {
  beforeAll(() => initLeadTracking());
  beforeEach(() => {
    document.body.innerHTML = "";
    window.gtag = vi.fn();
  });

  function clickLink(href: string) {
    const link = document.createElement("a");
    link.href = href;
    link.addEventListener("click", (event) => event.preventDefault());
    document.body.append(link);
    link.click();
  }

  it("tracks an email enquiry once", () => {
    clickLink("mailto:export@dryfruits.biz");
    expect(window.gtag).toHaveBeenCalledExactlyOnceWith("event", "qualify_lead", {
      lead_channel: "email", link_url: "mailto:export@dryfruits.biz", page_path: "/",
    });
  });

  it("tracks calls to the new number", () => {
    clickLink("tel:+62813125111");
    expect(window.gtag).toHaveBeenCalledExactlyOnceWith("event", "qualify_lead", {
      lead_channel: "phone", link_url: "tel:+62813125111", page_path: "/",
    });
  });

  it("keeps successful form submissions as a distinct lead channel", () => {
    trackFormLead();
    expect(window.gtag).toHaveBeenCalledExactlyOnceWith("event", "qualify_lead", {
      lead_channel: "form", link_url: "contact_form", page_path: "/",
    });
  });
});