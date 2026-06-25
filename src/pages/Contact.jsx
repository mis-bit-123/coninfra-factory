import { FiPhone, FiMail } from 'react-icons/fi';
import PageHero from '../components/shared/PageHero.jsx';
import LocationCards from '../components/contact/LocationCards.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import { company } from '../data/siteContent.js';

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get In Touch"
        description="For quotes, plant visits, or anything else — reach us directly or send a message."
      />

      <section className="bg-ci-charcoal pb-24 sm:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid md:grid-cols-2 gap-16">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              {company.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-3 text-xl font-display font-semibold text-ci-concrete hover:text-ci-red"
                >
                  <FiPhone className="text-ci-red" /> {phone}
                </a>
              ))}
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center gap-3 text-xl font-display font-semibold text-ci-concrete hover:text-ci-red"
              >
                <FiMail className="text-ci-red" /> {company.email}
              </a>
            </div>

            <LocationCards />
          </div>

          <div className="bg-ci-steel p-7 sm:p-10">
            <h3 className="font-display text-2xl font-bold uppercase text-ci-concrete mb-6">Send a Message</h3>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
