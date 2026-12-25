import { Link } from 'react-router-dom';
import { Camera, PlayCircle, Share2, MapPin, Phone, Mail } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/plans';

/**
 * 4-column dark footer matching the Stitch homepage design.
 */
export default function Footer() {
  return (
    <footer id="contact" className="bg-surface border-t border-outline-variant py-12">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-[10px] bg-primary text-on-primary flex items-center justify-center font-display font-bold text-base">
              G
            </span>
            <span className="font-display text-base font-bold uppercase tracking-wider text-on-surface">
              Grindspace <span className="text-primary">Fitness</span>
            </span>
          </div>
          <p className="text-xs text-on-surface-variant">
            BUILT BY DISCIPLINE. DEFINED BY GRIND.
          </p>
          <div className="flex items-center gap-2 pt-1">
            <a
              href="#instagram"
              aria-label="Instagram placeholder"
              className="w-9 h-9 rounded-[10px] bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#youtube"
              aria-label="YouTube placeholder"
              className="w-9 h-9 rounded-[10px] bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors"
            >
              <PlayCircle className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#social"
              aria-label="Social placeholder"
              className="w-9 h-9 rounded-[10px] bg-surface-container border border-outline-variant flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary transition-colors"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-on-surface mb-1">
            Quick Links
          </h3>
          <Link to="/" className="text-xs text-on-surface-variant hover:text-primary transition-colors">
            Home
          </Link>
          <Link to="/about" className="text-xs text-on-surface-variant hover:text-primary transition-colors">
            About &amp; Facilities
          </Link>
          <Link to="/login" className="text-xs text-on-surface-variant hover:text-primary transition-colors">
            Member Login
          </Link>
          <Link to="/register" className="text-xs text-on-surface-variant hover:text-primary transition-colors">
            Join Now
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-on-surface mb-1">
            Memberships
          </h3>
          {MEMBERSHIP_PLANS.map((plan) => (
            <Link
              key={plan.id}
              to="/memberships"
              className="text-xs text-on-surface-variant hover:text-primary transition-colors"
            >
              {plan.name} — {plan.formattedPrice}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-on-surface mb-1">
            Contact
          </h3>
          <p className="text-xs text-on-surface-variant flex items-start gap-2">
            <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <span>[Gym Street Address Placeholder, City]</span>
          </p>
          <p className="text-xs text-on-surface-variant flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span>[+91 00000 00000]</span>
          </p>
          <p className="text-xs text-on-surface-variant flex items-center gap-2">
            <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span>[contact@grindspace.example]</span>
          </p>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 mt-8 pt-6 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
        <p>© 2026 Grindspace Fitness. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#privacy" className="hover:text-on-surface transition-colors">
            Privacy Policy
          </a>
          <a href="#terms" className="hover:text-on-surface transition-colors">
            Terms and Conditions
          </a>
        </div>
      </div>
    </footer>
  );
}
