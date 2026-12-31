import { Layout } from "@/components/layout";
import { SEO } from "@/components/SEO";
import { socialImages } from "@/lib/socialImages";
import { generateBreadcrumbSchema } from "@/lib/schema";
import { ContactForm } from "@/components/forms";
import { EmailButton } from "@/components/EmailButton";
import { SecondaryButton, SecondaryLightButton } from "@/components/CTAButton";
import { companyInfo, socialLinks } from "@/data/companyData";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { socialIcons } from "@/lib/socialIcons";
import { SITE_URL } from "@/lib/constants";

const breadcrumbItems = [
  { name: "Home", url: SITE_URL },
  { name: "Contact", url: `${SITE_URL}/contact` },
];

export default function ContactPage() {
  return (
    <Layout>
      <SEO
        title="Request a Bulk Quote - Contact DFT Indonesia"
        description={`Email ${companyInfo.email} or use our website enquiry form for bulk dried fruit quotes. Call ${companyInfo.phone}.`}
        keywords={["contact dried fruit supplier", "bulk quote request", "Indonesian exporter contact", "wholesale dried fruit inquiry"]}
        canonical="/contact"
        ogImage={socialImages.contact}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems)),
        }}
      />
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-primary to-tropical-green-light">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center text-primary-foreground">
            <h1 className="text-4xl font-bold sm:text-5xl mb-4">
              Request a Quote
            </h1>
            <p className="text-xl text-on-primary-muted">
              Get in touch with our export team. We typically respond within 24 hours.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <EmailButton size="lg" />
              <SecondaryLightButton href="#enquiry-form" size="lg">
                Use the enquiry form
              </SecondaryLightButton>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold text-foreground mb-6">Get In Touch</h2>
              
              <address className="not-italic space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <a 
                      href={`mailto:${companyInfo.email}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {companyInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <a 
                      href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {companyInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Address</p>
                    <p className="text-muted-foreground">{companyInfo.address.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Working Hours</p>
                    <p className="text-muted-foreground">{companyInfo.workingHours.full}</p>
                  </div>
                </div>
              </address>

              {/* Quick Contact */}
              <div className="mt-8 p-6 rounded-xl bg-muted">
                <h3 className="font-semibold text-foreground mb-2">Quick Contact</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Email our export team or use the enquiry form. Phone calls are also available.
                </p>
                <div className="space-y-2">
                  <EmailButton variant="full" className="w-full sm:w-full" />
                  <SecondaryButton
                    href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
                    className="w-full"
                  >
                    <Phone className="h-5 w-5" />
                    Call {companyInfo.phone}
                  </SecondaryButton>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {Object.entries(socialLinks).map(([key, url]) => {
                    const Icon = socialIcons[key as keyof typeof socialIcons];
                    return (
                      <a
                        key={key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                        aria-label={`Follow us on ${key}`}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div id="enquiry-form" className="scroll-mt-24 rounded-2xl bg-card p-8 shadow-soft">
                <ContactForm variant="quote" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-12 bg-muted/30">
        <div className="container">
          <div className="aspect-[21/9] rounded-2xl bg-gradient-to-br from-secondary to-muted flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-muted-foreground/60 mx-auto mb-4" />
              <p className="text-muted-foreground">Map placeholder - {companyInfo.address.city}, Indonesia</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
