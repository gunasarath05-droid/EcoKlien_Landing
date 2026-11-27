import { Metadata } from "next";
import ThankYouPage from "@/views/thank-you/ThankYouPage";
import { getProduct } from "@/data/products";
import { getLocale } from "@/i18n/server";
import { thankYouMessages } from "@/i18n/messages/thankYou";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = thankYouMessages[await getLocale()];
  return {
    title: meta.title,
    // A confirmation page: keep it out of search results.
    robots: { index: false, follow: true },
  };
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ThankYou({ searchParams }: PageProps) {
  const { brochure: slug } = await searchParams;
  const locale = await getLocale();
  // Only a known product slug can pick a brochure; anything else shows the general thank-you.
  const product = typeof slug === "string" ? getProduct(slug, locale) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ThankYouPage
        brochure={
          product && {
            productName: product.hero.title,
            productSlug: product.slug,
            url: product.configurationsSection.ctaCard.brochureUrl,
          }
        }
      />
    </div>
  );
}
