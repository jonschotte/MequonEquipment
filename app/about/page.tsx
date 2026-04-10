import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "About Mequon Rentals – Trusted Residential Equipment Rental Services in Mequon, WI",
  description:
    "Learn about Mequon Rentals, the reliable choice for residential equipment rentals in Mequon, WI. We focus on quality tools, customer service, and affordable rental options for homeowners.",
  openGraph: {
    title:
      "About Mequon Rentals – Trusted Residential Equipment Rental Services in Mequon, WI",
    description:
      "Learn about Mequon Rentals, the reliable choice for residential equipment rentals in Mequon, WI. We focus on quality tools, customer service, and affordable rental options for homeowners.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <div className="hero-section about-hero">
        <div className="container">
          <div className="hero-wrapper">
            <h1 className="hero-heading anout-hero-heading">
              Conquer Your Project Today
            </h1>
            <p className="hero-paragraph">
              We have the tools to help you do the job in less time
            </p>
            <div className="hero-button-wrapper">
              <Link href="/rent-now" className="btn light outline w-button">
                Rent Now
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="content-section why-acme-sections">
        <div className="container">
          <div className="about-top-block">
            <div className="why-acme-block">
              <div className="why-acme-small-text">Why Mequon Rentals?</div>
              <h2 className="why-acme-heading">We work with you.</h2>
              <p className="why-acme-paragraph">
                No matter the scale of your project—from small home improvements
                to larger residential jobs—we’re here to make the rental process
                as straightforward and stress-free as possible. At Mequon
                Rentals, we believe in providing more than just equipment; we
                offer support, guidance, and flexible rental terms to suit your
                specific needs. With a range of tools and machines tailored for
                every job, our team is dedicated to helping you accomplish your
                tasks efficiently and affordably. Let us partner with you to
                turn your project plans into reality!
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="content-section">
        <div className="container shop-local-container">
          <div className="content-wrapper">
            <div className="meet-the-owners-wrapper">
              <div className="meet-the-owners-left" aria-hidden />
              <div className="meet-the-owners-right">
                <div className="owners-rich-text w-richtext">
                  <h2>Helping Homeowners Tackle Every Job</h2>
                  <p>
                    At Mequon Rentals, we understand the challenges of home
                    improvement projects. That’s why we offer a wide range of
                    equipment tailored for residential jobs—whether you’re
                    renovating, landscaping, or handling repairs around the
                    house.{" "}
                  </p>
                  <p>
                    Our easy-to-use rental equipment is maintained to the highest
                    standards, ensuring your project is completed quickly,
                    safely, and within budget.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-section contact-hero">
        <div className="container">
          <div className="hero-wrapper">
            <h1 className="hero-heading anout-hero-heading">Have Questions?</h1>
            <p className="hero-paragraph">
              Check out our FAQ section or give us a call. We would be happy to
              assist you with a rental or answer any questions you may have!
            </p>
            <div className="hero-button-wrapper">
              <Link href="/contact" className="btn light outline w-button">
                FAQs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
