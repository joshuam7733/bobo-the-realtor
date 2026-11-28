import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { PageIntro } from '@/components/ui/PageIntro';
import { Pending } from '@/components/ui/Pending';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  description: `How ${site.name} collects, uses and protects the personal information you share through this website.`,
  path: '/privacy-policy',
});

const LAST_UPDATED = '28 November 2026';

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageIntro
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy policy', path: '/privacy-policy' },
        ]}
        eyebrow="Legal"
        title="Privacy policy"
        lead={`Last updated ${LAST_UPDATED}.`}
      />
      <section className="section-tight !pb-28">
        <div className="container-page">
          <div className="max-w-[68ch] space-y-10 text-[1rem] leading-relaxed text-muted">
            <Pending>
              This is a plain-language starting point. Have it reviewed against Uganda&rsquo;s Data Protection and Privacy Act, 2019
              and add the data controller&rsquo;s verified contact details before launch.
            </Pending>
            <div>
              <h2 className="t-h3 mb-3 text-charcoal">What we collect</h2>
              <p>
                When you send an enquiry or request a consultation, we collect the details you choose to give us: your name, email
                address, telephone or WhatsApp number, the type of enquiry, any preferred date and time, and your message.
              </p>
            </div>
            <div>
              <h2 className="t-h3 mb-3 text-charcoal">How we use it</h2>
              <p>
                We use your details only to respond to your enquiry, arrange consultations or viewings, and follow up on the
                property matters you have asked about. We do not sell your information or share it with third parties for their
                own marketing.
              </p>
            </div>
            <div>
              <h2 className="t-h3 mb-3 text-charcoal">How it is handled</h2>
              <p>
                Form submissions are passed to the service we use to receive enquiries. They are kept only as long as needed to
                deal with your enquiry and any resulting property matter, or as required by law.
              </p>
            </div>
            <div>
              <h2 className="t-h3 mb-3 text-charcoal">Third-party links</h2>
              <p>
                This site links to Instagram and, where available, WhatsApp. Those services have their own privacy policies, which
                apply when you use them.
              </p>
            </div>
            <div>
              <h2 className="t-h3 mb-3 text-charcoal">Your choices</h2>
              <p>
                You can ask to see, correct or delete the personal information we hold about you at any time. Please use the{' '}
                <Link href="/contact" className="link-underline text-charcoal">
                  contact page
                </Link>{' '}
                to make a request.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
