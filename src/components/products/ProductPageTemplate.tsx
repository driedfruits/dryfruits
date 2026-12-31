import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { Product } from "@/data/products";
import { getRelatedProducts } from "@/data/products";
import { companyInfo } from "@/data/companyData";
import { useProducts } from "@/contexts/ProductsContext";
import { SEO } from "@/components/SEO";
import { getCategorySocialImage } from "@/lib/socialImages";
import { EmailButton } from "@/components/EmailButton";
import { SecondaryButton } from "@/components/CTAButton";
import { Badge } from "@/components/ui/badge";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { cn } from "@/lib/utils";
import { Leaf, Package, FileText, ChevronRight } from "lucide-react";
import { ProductSpecsTable } from "./ProductSpecsTable";
import { ProductLogistics } from "./ProductLogistics";
import { ProductFAQ } from "./ProductFAQ";

import { ProductDescriptionPackaging } from "./ProductDescriptionPackaging";
import { ProductSeasonality } from "./ProductSeasonality";
import { ProductQuickHighlights } from "./ProductQuickHighlights";

import { RelatedProducts } from "./RelatedProducts";
import { StickyInquiryBar } from "./StickyInquiryBar";

import { generateProductSchema, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/schema";
import { SITE_URL, categoryLabels } from "@/lib/constants";

interface ProductPageTemplateProps {
  product: Product;
}

export function ProductPageTemplate({ product }: ProductPageTemplateProps) {
  const { products } = useProducts();
  const relatedProducts = getRelatedProducts(products, product.id);

  // Image gallery state
  const gallery = product.images?.gallery || [];
  const mainImage = product.images?.main || "";
  const gallerySrcs = gallery.map(g => g.src);
  const galleryAlts = gallery.map(g => g.alt);
  const rawImages = [mainImage, ...gallerySrcs].filter(Boolean);
  const allImages = [...rawImages, ...Array(4).fill("/placeholder.svg")].slice(0, 4);
  const allAlts = [
    product.images?.mainAlt || `${product.name} wholesale`,
    ...galleryAlts,
    ...Array(4).fill(`${product.name} view`),
  ].slice(0, 4);
  const [selectedImage, setSelectedImage] = useState(allImages[0]);

  useEffect(() => {
    setSelectedImage(allImages[0]);
  }, [product.id]);

  const seoTitle = product.metaTitle || `Wholesale ${product.name} - Bulk Export from Indonesia`;
  const seoDescription = product.metaDescription || `Direct manufacturer of premium ${product.name.toLowerCase()} from Indonesia. ${product.isOrganic ? "USDA/EU Organic certified. " : ""}Bulk packaging available. MOQ ${product.pricing.moq}. View specs & pricing.`;
  const seoKeywords = product.keywords || [`bulk ${product.name.toLowerCase()}`, `wholesale ${product.name.toLowerCase()} Indonesia`, `${product.name.toLowerCase()} supplier`];

  // Get OG image - prefer product image, fall back to category image
  const ogImage = product.images?.main 
    ? `${SITE_URL}${product.images.main}` 
    : getCategorySocialImage(product.category);

  const breadcrumbItems = [
    { name: "Home", url: SITE_URL },
    { name: "Wholesale Dried Fruits", url: `${SITE_URL}/products` },
    { name: categoryLabels[product.category], url: `${SITE_URL}/products` },
    { name: `${product.name} Bulk`, url: `${SITE_URL}/products/${product.category}/${product.id}` },
  ];

  return (
    <>
      <SEO
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        canonical={`/products/${product.category}/${product.id}`}
        ogType="product"
        ogImage={ogImage}
      />
      {/* Product Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateProductSchema(product)),
        }}
      />

      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateBreadcrumbSchema(breadcrumbItems)),
        }}
      />

      {/* Product FAQ Schema */}
      {product.faqs && product.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateFAQSchema(product.faqs)),
          }}
        />
      )}

      <div className="min-h-screen bg-background pb-36 lg:pb-0">
        {/* Breadcrumb */}
        <div className="bg-muted/50 py-2 sm:py-4">
          <div className="container">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground overflow-x-auto scrollbar-hide whitespace-nowrap pb-1">
              <Link to="/" className="hidden sm:flex hover:text-primary transition-colors shrink-0 min-h-[44px] items-center">Home</Link>
              <ChevronRight className="hidden sm:block h-4 w-4 shrink-0" />
              <Link to="/products" className="hover:text-primary transition-colors shrink-0 min-h-[44px] flex items-center">Products</Link>
              <ChevronRight className="hidden sm:block h-4 w-4 shrink-0" />
              <Link to="/products" className="hidden sm:flex hover:text-primary transition-colors shrink-0 min-h-[44px] items-center">
                {categoryLabels[product.category]}
              </Link>
              <ChevronRight className="h-4 w-4 shrink-0" />
              <span className="text-foreground font-medium truncate max-w-[150px] sm:max-w-none">{product.shortName}</span>
            </nav>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-8 lg:py-16">
          <div className="container">
            <div className="grid gap-10 lg:grid-cols-2">
              {/* Product Image Gallery */}
              <div className="relative">
                <OptimizedImage
                  src={selectedImage}
                  alt={product.images?.mainAlt || `${product.name} wholesale supplier Indonesia - ${product.isOrganic ? "USDA & EU organic certified " : ""}${categoryLabels[product.category].toLowerCase()} for bulk export`}
                  aspectRatio="square"
                  width={600}
                  height={600}
                  placeholderSrc={product.images?.thumbnail}
                  priority={true}
                  className="rounded-2xl"
                  fallbackIcon={<Package className="h-32 w-32 text-muted-foreground/60" />}
                />
                {product.isOrganic && (
                  <Badge className="absolute top-3 left-3 bg-primary/95 text-primary-foreground z-10 shadow-md backdrop-blur-sm">
                    <Leaf className="h-3 w-3 mr-1" />
                    Organic Certified
                  </Badge>
                )}
                {/* Thumbnail Row */}
                <div className="grid grid-cols-4 gap-3 mt-4">
                  {allImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(img)}
                      className={cn(
                        "rounded-lg overflow-hidden transition-all",
                        selectedImage === img
                          ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
                          : "ring-1 ring-border opacity-70 hover:opacity-100"
                      )}
                      aria-label={allAlts[index] || `${product.name} view ${index + 1}`}
                    >
                      <OptimizedImage
                        src={img}
                        alt={allAlts[index] || `${product.name} view ${index + 1}`}
                        aspectRatio="square"
                        width={80}
                        height={80}
                        fallbackIcon={<Package className="h-6 w-6 text-muted-foreground/60" />}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Wholesale Data Card */}
              <div className="flex flex-col justify-center">
                <Badge variant="outline" className="w-fit mb-3">
                  {categoryLabels[product.category]}
                </Badge>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                  Wholesale {product.shortName}
                </h1>
                {product.tagline && (
                  <p className="text-lg text-muted-foreground mb-2">{product.tagline}</p>
                )}
                {product.description && (
                  <p className="text-muted-foreground mb-3">{product.description}</p>
                )}
                
                {/* Price */}
                <div className="mb-6">
                  <p className="text-2xl lg:text-3xl font-bold text-primary">{product.pricing.fobBase}</p>
                  <p className="text-sm text-muted-foreground">Volume discounts for container loads</p>
                </div>

                {/* Quick Highlights */}
                <ProductQuickHighlights product={product} />

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <EmailButton
                    variant="full"
                    size="lg"
                    subject={`Bulk ${product.shortName} enquiry`}
                  />
                  <SecondaryButton to="/contact" size="lg" className="w-full sm:w-auto">
                    <FileText className="h-5 w-5 mr-2" />
                    Request Bulk Quote
                  </SecondaryButton>
                  <SecondaryButton to="/samples" size="lg" className="w-full sm:w-auto">
                    <Package className="h-5 w-5 mr-2" />
                    Get Free Samples
                  </SecondaryButton>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Description & Packaging */}
        <ProductDescriptionPackaging product={product} />

        {/* Specifications Table */}
        <ProductSpecsTable product={product} />

        {/* Logistics & Packaging */}
        <ProductLogistics product={product} />

        {/* Seasonality */}
        <ProductSeasonality availability={product.availability} harvestMonths={product.harvestMonths} productName={product.name} />


        {/* Product FAQ */}
        <ProductFAQ faqs={product.faqs} productName={product.name} />

        {/* Compliance section removed */}

        {/* Related Products */}
        <RelatedProducts products={relatedProducts} />

        {/* Final CTA */}
        <section className="py-12 lg:py-16">
          <div className="container text-center">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-3">
              Ready to Order Bulk {product.shortName}?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Get in touch with our export team for pricing, samples, and custom requirements.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3">
              <EmailButton
                variant="full"
                size="lg"
                subject={`Bulk ${product.shortName} pricing and availability`}
              />
              <SecondaryButton to="/contact" size="lg" className="w-full sm:w-auto">
                Request Quote
              </SecondaryButton>
            </div>
          </div>
        </section>

        {/* Sticky Mobile CTA */}
        <StickyInquiryBar product={product} />
      </div>
    </>
  );
}
