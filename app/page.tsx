import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title:
    "Residential Equipment Rentals in Mequon, WI – Quality Tools & Supplies | Mequon Rentals",
  description:
    "Need equipment for your home project? Mequon Rentals provides high-quality residential equipment rentals in Mequon, WI. From power tools to yard equipment, rent what you need with ease.",
  openGraph: {
    title:
      "Residential Equipment Rentals in Mequon, WI – Quality Tools & Supplies | Mequon Rentals",
    description:
      "Need equipment for your home project? Mequon Rentals provides high-quality residential equipment rentals in Mequon, WI. From power tools to yard equipment, rent what you need with ease.",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <div className="hero-section">
        <div className="container">
          <div className="hero-wrapper">
            <h1 className="hero-heading">
              Get the Right Equipment for Your Home Projects
            </h1>
            <p className="hero-paragraph">
              Easy, Affordable Rentals for Every Home Improvement Need in the
              Mequon Area
            </p>
            <div className="hero-button-wrapper">
              <Link href="/rent-now" className="btn light outline w-button">
                Browse Our Residential Equipment
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="support-section">
        <div className="container">
          <div className="support-top-wrapper">
            <div className="support-top-left">
              <div className="support-top-details-text">
                How to get the equipment
              </div>
              <h2 className="support-top-heading">Three Easy Steps</h2>
            </div>
            <div className="support-top-right">
              <p>
                Our goal is to make the rental process as easy as possible. Our
                booking process makes it very easy accomplish any of your
                residential projects
              </p>
            </div>
          </div>
          <div className="support-wrapper">
            <div className="support-column">
              <div className="support-square">
                <div className="support-square-number">01</div>
                <div className="support-square-text">Rent oNline </div>
              </div>
              <p>
                Getting the right equipment for your job is easy. Simply select
                the equipment you want and check out. All of the instructions for
                pick up will be in the confirmation email
              </p>
            </div>
            <div className="support-column">
              <div className="support-square">
                <div className="support-square-number">02</div>
                <div className="support-square-text">
                  Sign the <br />
                  E-waiver
                </div>
              </div>
              <p>
                You will also receive a link with a waiver to sign, acknowledging
                responsibility and information on how to safely operate the
                equipment.{" "}
              </p>
            </div>
            <div className="support-column">
              <div className="support-square">
                <div className="support-square-number">03</div>
                <div className="support-square-text">
                  Equipment Delivery or Pick up
                </div>
              </div>
              <p>
                Pick it up at our base location or call us to arrange delivery.{" "}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="safe-section">
        <div className="container">
          <div className="safe-wrapper">
            <h2 className="safe-heading">Rental Policy</h2>
            <p className="safe-paragraph">
              Our online waivers makes the rental process quick and simple to
              help
              <br />
              you get your job done fast{" "}
            </p>
            <div className="safe-button-wrapper">
              <a
                href={SITE.waiverUrl}
                className="btn light hero safe w-button"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read our Rental Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
