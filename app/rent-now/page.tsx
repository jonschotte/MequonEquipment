import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Rent Now",
  description:
    "Learn about Mequon Rentals, the reliable choice for residential equipment rentals in Mequon, WI. We focus on quality tools, customer service, and affordable rental options for homeowners.",
  openGraph: {
    title: "Rent Now",
    description:
      "Learn about Mequon Rentals, the reliable choice for residential equipment rentals in Mequon, WI. We focus on quality tools, customer service, and affordable rental options for homeowners.",
    type: "website",
  },
};

export default function RentNowPage() {
  return (
    <div className="div-block">
      <div className="modal-wrapper">
        <div className="w-embed w-iframe">
          <iframe
            title="Equipment rental catalog"
            className="rental-catalog-frame"
            height={1080}
            src={SITE.rentalCatalogIframe}
          />
        </div>
      </div>
    </div>
  );
}
