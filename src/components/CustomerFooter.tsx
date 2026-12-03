import React from 'react';
import { IMAGES } from '../data/catalog';
import { SocialLinks } from './SocialLinks';

interface CustomerFooterProps {
  onToast: (msg: string) => void;
}

export const CustomerFooter: React.FC<CustomerFooterProps> = ({ onToast }) => {
  return (
    <footer className="bg-chocolate-dark text-on-chocolate-dark pt-gutter-md lg:pt-gutter-lg pb-24 border-t border-outline/30">
      <div className="max-w-7xl mx-auto px-page-margin lg:px-gutter-xl flex flex-col lg:flex-row flex-wrap items-start lg:items-center justify-between gap-gutter-md">
        <div className="flex items-start lg:items-center gap-gutter-sm">
          <img
            src={IMAGES.brandLogo}
            width={44}
            height={44}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            alt="Flavorist Logo"
            className="w-11 h-11 object-contain shrink-0"
          />
          <div className="flex flex-col">
            <p className="font-body text-body-md text-surface-container-high">
              Shop 09, AA Block Mkt, Canal Gardens, Lahore · Free Home Delivery
            </p>
            <p className="font-body text-label-sm text-surface-container-high/80">
              Fast, Fresh &amp; Delicious...
            </p>
            <a
              href="mailto:flavorist.pk@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-md text-cream-gold hover:text-primary transition-colors w-fit"
            >
              flavorist.pk@gmail.com
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <SocialLinks variant="footer" onToast={onToast} />
          <span className="font-label text-label-sm text-surface-container-high uppercase">
            Order Now:
          </span>
          <a
            href="tel:03020207999"
            className="font-label text-label-lg text-cream-gold tabular-nums hover:text-primary transition-colors"
          >
            0302 0207999
          </a>
          <a
            href="tel:03002027026"
            className="font-label text-label-lg text-cream-gold tabular-nums hover:text-primary transition-colors"
          >
            0300 2027026
          </a>
        </div>
      </div>
    </footer>
  );
};
