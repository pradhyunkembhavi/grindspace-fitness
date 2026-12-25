import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, Dumbbell, Activity, Zap } from 'lucide-react';
import PublicLayout from '../../layouts/PublicLayout';
import SectionHeading from '../../components/SectionHeading';
import PrimaryButton from '../../components/PrimaryButton';

import aboutImg from '../../assets/images/home-2.png';
import strengthImg from '../../assets/images/home-3.png';
import cardioImg from '../../assets/images/home-4.png';
import functionalImg from '../../assets/images/home-5.png';
import personalImg from '../../assets/images/home-6.png';
import equipmentImg from '../../assets/images/home-7.png';

export default function AboutFacilitiesPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#facilities') {
      const el = document.getElementById('facilities');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <PublicLayout>
      {/* Page Header */}
      <section className="py-12 lg:py-16 border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-primary">
              ABOUT GRINDSPACE
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight text-on-surface text-balance">
              BUILT BY DISCIPLINE. DEFINED BY GRIND.
            </h1>
            <p className="font-body text-base md:text-lg text-on-surface-variant max-w-prose">
              We built Grindspace Fitness for athletes, lifters, and professionals who demand more than row after row of generic machines. Every zone is designed for focused execution.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-outline-variant">
              <img
                src={aboutImg}
                alt="Athlete chalking hands at Grindspace"
                className="w-full h-72 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Detailed Grid */}
      <section id="facilities" className="py-12 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex flex-col gap-12">
          <SectionHeading
            eyebrow="FIVE DEDICATED ZONES"
            title="FACILITIES & EQUIPMENT"
          />

          {/* Zone 01 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-surface-container border border-outline-variant rounded-2xl overflow-hidden">
            <img
              src={strengthImg}
              alt="Strength Training"
              className="lg:col-span-6 w-full h-72 lg:h-80 object-cover"
            />
            <div className="lg:col-span-6 p-6 lg:p-8 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-primary">
                <Dumbbell className="w-5 h-5" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest">
                  ZONE 01
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-on-surface">
                Strength Training
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Eight competition-grade power racks, dedicated deadlift platforms, calibrated steel plates, and specialty bars for powerlifting and hypertrophy.
              </p>
            </div>
          </div>

          {/* Zone 02 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-surface-container border border-outline-variant rounded-2xl overflow-hidden">
            <div className="lg:col-span-6 p-6 lg:p-8 flex flex-col gap-4 order-2 lg:order-1">
              <div className="flex items-center gap-2 text-primary">
                <Activity className="w-5 h-5" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest">
                  ZONE 02
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-on-surface">
                Cardio Training
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Self-powered curved sprint treadmills, Concept2 rowers, SkiErgs, and assault air bikes built for high-output metabolic conditioning.
              </p>
            </div>
            <img
              src={cardioImg}
              alt="Cardio Training"
              className="lg:col-span-6 w-full h-72 lg:h-80 object-cover order-1 lg:order-2"
            />
          </div>

          {/* Zone 03 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-surface-container border border-outline-variant rounded-2xl overflow-hidden">
            <img
              src={functionalImg}
              alt="Functional Training"
              className="lg:col-span-6 w-full h-72 lg:h-80 object-cover"
            />
            <div className="lg:col-span-6 p-6 lg:p-8 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-primary">
                <Zap className="w-5 h-5" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest">
                  ZONE 03
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-on-surface">
                Functional Training
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                30-meter shock-absorbent turf lane equipped with weighted prowler sleds, competition kettlebells, battle ropes, and gymnastic rigs.
              </p>
            </div>
          </div>

          {/* Zones 04 & 05 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-surface-container border border-outline-variant rounded-2xl overflow-hidden flex flex-col">
              <img
                src={personalImg}
                alt="Personal Training"
                className="w-full h-64 object-cover"
              />
              <div className="p-6 flex flex-col gap-2">
                <h3 className="font-display text-xl font-semibold uppercase text-on-surface">
                  Personal Training
                </h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  One-on-one strength coaching, movement screening, and custom programming tailored to your athletic goals.
                </p>
              </div>
            </article>

            <article className="bg-surface-container border border-outline-variant rounded-2xl overflow-hidden flex flex-col">
              <img
                src={equipmentImg}
                alt="Modern Equipment"
                className="w-full h-64 object-cover"
              />
              <div className="p-6 flex flex-col gap-2">
                <h3 className="font-display text-xl font-semibold uppercase text-on-surface">
                  Modern Equipment
                </h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  Precision plate-loaded leverage machines, dual adjustable pulley towers, and knurled steel dumbbells up to 60 kg.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 bg-surface-container-low">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-display text-2xl font-bold uppercase text-on-surface">
              READY TO STEP ON THE FLOOR?
            </h2>
            <p className="font-body text-sm text-on-surface-variant">
              Compare our four membership plans and activate your access today.
            </p>
          </div>
          <PrimaryButton to="/memberships" className="shrink-0">
            <span>View Membership Plans</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </PrimaryButton>
        </div>
      </section>
    </PublicLayout>
  );
}
