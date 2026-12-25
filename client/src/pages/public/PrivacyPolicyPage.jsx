import PublicLayout from '../../layouts/PublicLayout';
import usePageMeta from '../../hooks/usePageMeta';

export default function PrivacyPolicyPage() {
  usePageMeta(
    'Privacy Policy (Draft)',
    'Draft Privacy Policy for Grindspace Fitness outlining account data, authentication cookies, and security practices.'
  );

  return (
    <PublicLayout>
      <section className="py-12 lg:py-20 bg-surface">
        <div className="max-w-[900px] mx-auto px-4 md:px-8 flex flex-col gap-8">
          <div className="border-b border-outline-variant pb-6 flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              LEGAL DRAFT — PLACEHOLDER BUSINESS DETAILS
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-bold uppercase text-on-surface">
              Privacy Policy
            </h1>
            <p className="font-body text-sm text-on-surface-variant">
              This draft outlines how Grindspace Fitness handles user account data. Replace bracketed business details before public commercial launch.
            </p>
          </div>

          <div className="flex flex-col gap-6 font-body text-sm text-on-surface-variant leading-relaxed">
            <section className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-2">
              <h2 className="font-display text-lg font-bold uppercase text-on-surface">
                1. Information We Collect
              </h2>
              <p>
                When you register an account, we collect your full name, email address, phone number, and a securely hashed password. We never store raw passwords or payment card credentials.
              </p>
            </section>

            <section className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-2">
              <h2 className="font-display text-lg font-bold uppercase text-on-surface">
                2. Authentication Cookies
              </h2>
              <p>
                We use secure HTTP-only cookies to maintain authenticated sessions. These cookies are not accessible to client-side scripts and are cleared upon logout or password reset.
              </p>
            </section>

            <section className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-2">
              <h2 className="font-display text-lg font-bold uppercase text-on-surface">
                3. Password Reset &amp; Transactional Emails
              </h2>
              <p>
                If you request a password reset, a time-limited, single-use reset link is sent to your registered email address. Reset tokens are stored only as cryptographic hashes.
              </p>
            </section>

            <section className="bg-surface-container border border-outline-variant rounded-2xl p-6 flex flex-col gap-2">
              <h2 className="font-display text-lg font-bold uppercase text-on-surface">
                4. Contact for Privacy Requests
              </h2>
              <p>
                Grindspace Fitness is currently operating as a demonstration platform. Official legal entity and privacy contact details will be published here prior to commercial launch.
              </p>
            </section>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
