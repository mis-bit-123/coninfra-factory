import { FiFacebook, FiLinkedin, FiYoutube, FiInstagram, FiTwitter, FiMail, FiPhone } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { company, locations, productCategories } from '../../data/siteContent.js';

const socialIcons = [
  { href: company.social.facebook, Icon: FiFacebook, label: 'Facebook' },
  { href: company.social.linkedin, Icon: FiLinkedin, label: 'LinkedIn' },
  { href: company.social.youtube, Icon: FiYoutube, label: 'YouTube' },
  { href: company.social.instagram, Icon: FiInstagram, label: 'Instagram' },
  { href: company.social.twitter, Icon: FiTwitter, label: 'Twitter' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ci-red/15" style={{ background: '#060606' }}>
      {/* Aurora ambient — bottom corners */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[300px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at bottom left, rgba(200,16,46,0.18) 0%, transparent 65%)',
          filter: 'blur(120px)',
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[250px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at bottom right, rgba(200,16,46,0.12) 0%, transparent 65%)',
          filter: 'blur(140px)',
        }}
      />

      {/* Hazard accent stripe */}
      <div className="hazard-stripe h-1 w-full relative z-10" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 flex flex-col gap-4">
          <span className="font-display font-bold text-2xl uppercase text-white">
            {company.shortName} <span className="text-ci-red">Machinery</span>
          </span>
          <p className="text-sm text-ci-graphite max-w-sm leading-relaxed">
            Construction equipment manufacturer and exporter based in Ahmedabad, Gujarat —{' '}
            {company.certification}.
          </p>
          <div className="flex gap-3 mt-2">
            {socialIcons.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="h-9 w-9 flex items-center justify-center border border-ci-line text-white/60 hover:border-ci-red hover:text-ci-red transition-all duration-200 hover:shadow-[0_0_12px_rgba(200,16,46,0.25)]"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 font-mono text-sm">
          <span className="uppercase tracking-wider text-ci-red mb-1">Quick Links</span>
          <Link to="/" className="text-ci-graphite hover:text-white transition-colors">Home</Link>
          <Link to="/about" className="text-ci-graphite hover:text-white transition-colors">About Us</Link>
          <Link to="/gallery" className="text-ci-graphite hover:text-white transition-colors">Gallery</Link>
          <Link to="/videos" className="text-ci-graphite hover:text-white transition-colors">Videos</Link>
          <Link to="/contact" className="text-ci-graphite hover:text-white transition-colors">Contact Us</Link>
        </div>

        <div className="flex flex-col gap-3 text-sm text-ci-graphite">
          <span className="font-mono uppercase tracking-wider text-ci-red mb-1">Contact</span>
          <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
            <FiMail className="text-ci-red shrink-0" /> {company.email}
          </a>
          {company.phones.map((phone) => (
            <a key={phone} href={`tel:${phone.replace(/\s+/g, '')}`} className="flex items-center gap-2 hover:text-white transition-colors">
              <FiPhone className="text-ci-red shrink-0" /> {phone}
            </a>
          ))}
          <div className="mt-2 leading-relaxed">
            <span className="block text-white/60 font-mono text-xs uppercase mb-1">{locations[0].label}</span>
            {locations[0].lines.join(' ')}
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-ci-line mx-5 sm:mx-8" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 py-6 flex flex-col md:flex-row gap-3 justify-between text-xs text-ci-graphite font-mono">
        <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
        <span className="truncate">{productCategories.slice(0, 4).join(' · ')}</span>
      </div>
    </footer>
  );
}
