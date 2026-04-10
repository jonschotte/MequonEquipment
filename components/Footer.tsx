import Image from "next/image";
import Link from "next/link";
import { ASSETS, SITE } from "@/lib/site";

export function Footer() {
  return (
    <div className="footer">
      <div className="container">
        <div className="footer-wrapper">
          <div className="footer-logo-column">
            <Link href="/" className="w-inline-block">
              <Image
                src={ASSETS.logo}
                alt={`${SITE.title} logo`}
                width={204}
                height={80}
                sizes="204px"
                unoptimized
              />
            </Link>
          </div>
          <div>
            <a
              href={SITE.social.facebook}
              className="social-footer-link w-inline-block"
              rel="noopener noreferrer"
            >
              <Image
                src={ASSETS.facebookIcon}
                width={30}
                height={30}
                alt="Facebook"
                unoptimized
              />
            </a>
            <a
              href={SITE.social.instagram}
              target="_blank"
              className="social-footer-link w-inline-block"
              rel="noopener noreferrer"
            >
              <Image
                src={ASSETS.instagramIcon}
                width={30}
                height={30}
                alt="Instagram"
                unoptimized
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
