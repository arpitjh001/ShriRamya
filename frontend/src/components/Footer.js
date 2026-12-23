import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-24 border-t border-accent/40 bg-charcoal text-primary-foreground">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-20 lg:px-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-6 lg:col-span-1">
            <Link to="/" className="inline-block">
              <img
                src={`${process.env.PUBLIC_URL}/logo.png`}
                alt="Shri Ramya"
                className="footer-logo"
              />
            </Link>
            <p className="text-sm leading-relaxed text-primary-foreground/80">
              House of handcrafted Indian attire curated for weddings, festivities, and timeless celebrations.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/share/1E721X6FAg/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 text-accent hover:border-accent hover:bg-accent hover:text-charcoal"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/shriramya_royal_ethnic_attire?utm_source=qr&igsh=MW1wbHVwenhtdzAwcw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 text-accent hover:border-accent hover:bg-accent hover:text-charcoal"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 text-accent hover:border-accent hover:bg-accent hover:text-charcoal"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-2xl font-medium text-primary-foreground">Shop Collections</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><Link to="/products?category=Sarees" className="hover:text-accent">Sarees</Link></li>
              <li><Link to="/products?category=Suits" className="hover:text-accent">Suits</Link></li>
              <li><Link to="/products?category=Dupattas" className="hover:text-accent">Dupattas</Link></li>
              <li><Link to="/lookbook" className="hover:text-accent">Lookbook</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-2xl font-medium text-primary-foreground">Guest Relations</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><Link to="/about" className="hover:text-accent">Our Heritage</Link></li>
              <li><Link to="/track-order" className="hover:text-accent">Track Your Order</Link></li>
              <li><Link to="/fabric-care" className="hover:text-accent">Artisanal Care Guide</Link></li>
              <li><Link to="/contact" className="hover:text-accent">Visit Our Studio</Link></li>
              <li><Link to="/blog" className="hover:text-accent">The Heritage Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-2xl font-medium text-primary-foreground">Stay Connected</h4>
            <ul className="space-y-5 text-sm text-primary-foreground/80">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-accent" />
                <span>admin@shriramya.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-accent/20 pt-6 text-center text-[11px] uppercase tracking-[0.24em] text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Shri Ramya. Handcrafted in India.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
