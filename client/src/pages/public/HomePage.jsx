import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Dumbbell,
  Activity,
  Zap,
  Award,
  Cog,
  ChevronDown,
} from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import PrimaryButton from '../../components/PrimaryButton';
import SecondaryButton from '../../components/SecondaryButton';
import SectionHeading from '../../components/SectionHeading';
import FeatureCard from '../../components/FeatureCard';
import MembershipCard from '../../components/MembershipCard';
import LoadingIndicator from '../../components/LoadingIndicator';
import usePageMeta from '../../hooks/usePageMeta';
import { getPlansRequest } from '../../services/planService';

import heroImg from '../../assets/images/home-1.png';
import aboutImg from '../../assets/images/home-2.png';
import strengthImg from '../../assets/images/home-3.png';
import cardioImg from '../../assets/images/home-4.png';
import functionalImg from '../../assets/images/home-5.png';
import personalImg from '../../assets/images/home-6.png';
import equipmentImg from '../../assets/images/home-7.png';

const FACILITIES = [
  {
    title: 'Strength Training',
    image: strengthImg,
    imageAlt: 'Strength Training zone with Olympic barbells',
    icon: Dumbbell,
    description:
      'Competition power racks, deadlift platforms, and calibrated plates built for serious progression.',
    wide: false,
  },
  {
    title: 'Cardio Training',
    image: cardioImg,
    imageAlt: 'Cardio Training zone with curved treadmills',
    icon: Activity,
    description:
      'Non-motorized curved treadmills, assault air bikes, and rowing ergometers for peak conditioning.',
    wide: false,
  },
  {
    title: 'Functional Training',
    image: functionalImg,
    imageAlt: 'Functional Training turf lane with sleds',
    icon: Zap,
    description:
      '30-meter sprint turf, prowler sleds, cast-iron kettlebells, and plyometric rig setups.',
    wide: false,
  },
  {
    title: 'Personal Training',
    image: personalImg,
    imageAlt: 'Personal Training one-on-one coaching',
    icon: Award,
    description:
      'Certified strength coaches delivering structured periodization, form mastery, and accountability.',
    wide: false,
  },
  {
    title: 'Modern Equipment',
    image: equipmentImg,
    imageAlt: 'Modern precision plate-loaded gym equipment',
    icon: Cog,
    description:
      'Biomechanically engineered plate-loaded machines, dual-pulley cable towers, and precision dumbbells up to 60 kg.',
    wide: true,
  },
];

const TRAINING_STANDARDS = [
  {
    code: 'STANDARD 01',
    title: 'Zero-Clutter Training Floor',
    description:
      'Dedicated strength racks, turf lanes, and conditioning equipment organized for uninterrupted sets without crowding.',
  },
  {
    code: 'STANDARD 02',
    title: 'Transparent INR Memberships',
    description:
      'Four straightforward plans—Monthly, Quarterly, Half Yearly, and Yearly—with zero hidden fees or surprise add-ons.',
  },
  {
    code: 'STANDARD 03',
    title: 'Digital Validity Tracking',
    description:
      'View your start date, expiry date, remaining days, and renewal status directly from your member dashboard.',
  },
];

const FAQS = [
  {
    question: 'How do I purchase a membership?',
    answer:
      'Select your preferred plan on the Memberships page, create or log into your Grindspace account, and proceed through the checkout flow.',
  },
  {
    question: 'Can I renew my membership?',
    answer:
      'Yes. Log into your User Dashboard and click Renew Membership to extend your active plan or schedule your next cycle seamlessly.',
  },
  {
    question: 'How can I check my membership expiry?',
    answer:
      'Your start date, exact expiry date, and remaining validity days are displayed on your User Dashboard Overview and My Membership page.',
  },
  {
    question: 'Which payment methods are supported?',
    answer:
      'Checkout currently operates in Demo UPI QR simulation mode for testing purposes—no real money is transferred.',
  },
  {
    question: 'How do I contact the gym?',
    answer:
      'Grindspace Fitness is currently operating as a demonstration platform. Official front-desk and club contact details will be published here upon commercial launch.',
  },
];

export default function HomePage() {
  usePageMeta(
    '',
    'Grindspace Fitness is a modern strength and conditioning gym platform with transparent INR membership plans and member management.'
  );
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [plans, setPlans] = useState([]);
  const [plansLoading, setPlansLoading] = useState(true);
  const [plansError, setPlansError] = useState('');

  useEffect(() => {
    let active = true;
    getPlansRequest()
      .then((data) => {
        if (active) setPlans(data);
      })
      .catch((err) => {
        if (active) setPlansError(err.message);
      })
      .finally(() => {
        if (active) setPlansLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative min-h-[600px] lg:min-h-[740px] flex items-center overflow-hidden border-b border-outline-variant">
        <img
          src={heroImg}
          alt="Grindspace Fitness industrial strength training floor with Olympic power racks"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/35" />

        <div className="relative z-10 max-w-[1280px] mx-auto w-full px-4 md:px-8 py-16">
          <div className="max-w-2xl flex flex-col gap-6">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
              BUILT BY DISCIPLINE. DEFINED BY GRIND.
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-[64px] font-bold uppercase leading-[1.06] tracking-tight text-on-surface text-balance">
              YOUR LIMITS ARE MADE TO BE BROKEN.
            </h1>
            <p className="font-body text-base md:text-lg text-on-surface-variant max-w-prose">
              More than a gym. A space built for discipline, strength, and transformation. Your journey starts here.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <PrimaryButton to="/memberships" className="px-8 py-4">
                <span>EXPLORE MEMBERSHIPS</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton to="/about" className="px-8 py-4 bg-surface-container/90">
                <span>DISCOVER GRINDSPACE</span>
              </SecondaryButton>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 lg:py-20 border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-outline-variant bg-surface-container">
              <img
                src={aboutImg}
                alt="Athlete preparing for a heavy lift at Grindspace Fitness"
                className="w-full h-80 lg:h-[460px] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <SectionHeading
              eyebrow="THE PHILOSOPHY"
              title="MORE THAN JUST A WORKOUT."
            />
            <p className="font-body text-base text-on-surface-variant leading-relaxed">
              Grindspace Fitness was engineered for people who treat training as a daily standard, not a seasonal hobby. Every square foot is stripped of distraction—replaced by competition-grade iron, deliberate lighting, and an atmosphere that demands your best effort.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant">
              <div>
                <p className="font-display text-2xl font-bold text-primary tabular-nums">
                  18,000+
                </p>
                <p className="font-body text-xs text-on-surface-variant mt-1">
                  Sq. ft. industrial training floor
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-primary tabular-nums">
                  05:00 – 23:00
                </p>
                <p className="font-body text-xs text-on-surface-variant mt-1">
                  Daily performance access
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section id="facilities" className="py-12 lg:py-20 border-b border-outline-variant bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="TRAINING ZONES"
              title="ENGINEERED FOR PERFORMANCE."
            />
            <Link
              to="/about#facilities"
              className="inline-flex items-center gap-1.5 font-display text-sm font-bold uppercase tracking-wider text-primary hover:underline shrink-0"
            >
              <span>Explore All Facilities</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {FACILITIES.map((facility) => (
              <FeatureCard key={facility.title} {...facility} />
            ))}
          </div>
        </div>
      </section>

      {/* Membership Preview Section */}
      <section id="memberships" className="py-12 lg:py-20 border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <SectionHeading
            eyebrow="MEMBERSHIPS"
            title="CHOOSE YOUR COMMITMENT."
            description="Transparent pricing in INR with full access to all training zones. Pick your duration and lock in your routine."
            className="mb-12"
          />

          {plansLoading ? (
            <div className="py-8">
              <LoadingIndicator label="Loading membership plans..." />
            </div>
          ) : plansError ? (
            <div role="alert" className="rounded-xl border border-error/40 bg-error-container/40 p-6 text-sm text-on-error-container">
              {plansError}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {plans.map((plan) => (
                <MembershipCard key={plan.id} plan={plan} variant="preview" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Training Standards Section */}
      <section className="py-12 lg:py-20 border-b border-outline-variant bg-surface">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <SectionHeading
            eyebrow="THE GRINDSPACE STANDARD"
            title="BUILT IN THE ROOM."
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TRAINING_STANDARDS.map((item) => (
              <article
                key={item.code}
                className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col justify-between gap-6 h-full hover:border-primary/40 transition-colors duration-200"
              >
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-xs uppercase tracking-widest text-primary">
                    {item.code}
                  </span>
                  <h3 className="font-display text-xl font-bold uppercase text-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 lg:py-20 bg-surface-container-low">
        <div className="max-w-[900px] mx-auto px-4 md:px-8">
          <SectionHeading
            eyebrow="FAQ"
            title="FREQUENTLY ASKED QUESTIONS."
            className="mb-12"
          />

          <div className="flex flex-col gap-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={faq.question}
                  className="bg-surface-container border border-outline-variant rounded-2xl p-6"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left font-title text-base font-semibold text-on-surface cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-primary shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-4 pt-4 border-t border-outline-variant text-sm text-on-surface-variant leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
