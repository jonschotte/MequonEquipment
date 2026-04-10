import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { ASSETS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Mequon Rentals – Residential Equipment Rental Experts in Mequon, WI",
  description:
    "Have questions about renting equipment? Contact Mequon Rentals! Our team in Mequon, WI is here to help you find the right equipment for your home project. Reach out today.",
  openGraph: {
    title:
      "Contact Mequon Rentals – Residential Equipment Rental Experts in Mequon, WI",
    description:
      "Have questions about renting equipment? Contact Mequon Rentals! Our team in Mequon, WI is here to help you find the right equipment for your home project. Reach out today.",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <div className="contact-hero-section">
        <div className="contact-hero-bg-wrapper">
          <div className="container contact">
            <h1 className="heading">Contact Mequon Rentals</h1>
            <div className="contact-block-wrapper">
              <div className="contact-block">
                <Image
                  src={ASSETS.contactChatIcon}
                  alt=""
                  width={48}
                  height={48}
                  className="contact-icon"
                  unoptimized
                />
                <h2>Contact Us</h2>
                <p>
                  We’re here to assist with any questions or concerns you have
                  about renting equipment for your next home project.
                </p>
                <Link href="#contact" className="btn w-button">
                  Send Us A Message
                </Link>
              </div>
            </div>
          </div>
          <div className="contact-image-div" aria-hidden />
        </div>
      </div>

      <div id="contact" className="content-section">
        <div className="container">
          <div className="contact-wrapper">
            <div className="contact-left">
              <h2>Contact Us</h2>
              <div className="w-richtext">
                <p>
                  {SITE.addressLine1}
                  <br />
                  {SITE.addressLine2}
                </p>
                <p>
                  <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
                  <br />
                </p>
              </div>
            </div>
            <div className="contact-right">
              <h2>Contact Form</h2>
              <p>
                Send us a message and we&apos;ll get back to you as soon as we
                can!{" "}
              </p>
              <div className="w-form">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
