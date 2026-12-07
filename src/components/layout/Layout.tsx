import { EnquiryProvider, QuoteLink } from "../forms/EnquiryModal";
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { getToken, logout } from '../../services/leads';
import { Phone, Mail, ShieldCheck, Menu, X, ChevronDown, MapPin } from 'lucide-react';
import { site } from '../../data/site';
import { products } from '../../data/products';
import { services } from '../../data/content';
import { Container } from '../ui';

const nav: { label: string; to: string; mega?: boolean; children?: { label: string; to: string }[] }[] = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products", mega: true },
  { label: "Our Clients", to: "/clients" },
  { label: "Product Catalogue", to: "/catalogues" },
  { label: "Services", to: "/services" },
  { label: "News", to: "/blog" },
  { label: "Contact Us", to: "/contact" },
];

const adminNav: typeof nav = [
  { label: "View Leads", to: "/leads" },
  { label: "Add Product Catalogue", to: "/add-catalogue" },
  { label: "View Product Catalogue", to: "/view-catalogues" },
  { label: "View Download Product Catalogue Lists", to: "/catalogue-downloads" },
];

/** WhatsApp brand logo (lucide has no brand icons). */
function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.78h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zM20.52 3.45A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41z" />
    </svg>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const authed = !!getToken();
  // Login appears in the nav only after the visitor opens Contact Us (or the Login page itself).
  // Once logged in, the nav switches to the admin tabs.
  const items: typeof nav = authed
    ? adminNav
    : pathname === '/contact' || pathname === '/login'
      ? [...nav, { label: 'Login', to: '/login' }]
      : nav;
  const doLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/login', { replace: true });
  };
  const logoutBtn = 'rounded bg-navy px-4 py-2 text-sm font-bold text-white hover:bg-brand';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setMenu(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded px-3 py-2 text-sm font-bold transition-colors ${isActive ? 'text-brand' : 'text-navy hover:text-brand'}`;

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="bg-navy text-xs text-white/90">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href={site.phoneHref} className="inline-flex items-center gap-1.5 hover:text-white"><Phone size={13} aria-hidden /> {site.phone}</a>
            <a href={`mailto:${site.salesEmail}`} className="inline-flex items-center gap-1.5 hover:text-white"><Mail size={13} aria-hidden /> {site.salesEmail}</a>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-1.5 sm:inline-flex"><ShieldCheck size={13} aria-hidden /> ISO 9001:2015 certified</span>
            <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white"><WhatsAppIcon size={14} /> WhatsApp</a>
          </div>
        </Container>
      </div>

      <header className={`sticky top-0 z-50 border-b border-slate-200 bg-white transition-shadow ${scrolled ? 'shadow-md' : ''}`}>
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Link to="/" className="flex items-center gap-2" aria-label="IMSET home">
            <img src="/images/imset-logo.png" alt="IMSET" className="h-10 w-auto lg:h-12" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center lg:flex">
            {items.map((item) =>
              item.mega || item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setMenu(item.label)}
                  onMouseLeave={() => setMenu(null)}
                >
                  <button
                    type="button"
                    aria-expanded={menu === item.label}
                    aria-haspopup="true"
                    onClick={() => setMenu(menu === item.label ? null : item.label)}
                    className="inline-flex items-center gap-1 rounded px-3 py-2 text-sm font-bold text-navy hover:text-brand"
                  >
                    {item.label} <ChevronDown size={14} aria-hidden />
                  </button>
                  {menu === item.label && item.mega && (
                    <div className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-2">
                      <div className="rounded-sm border border-slate-200 bg-white p-4 shadow-xl">
                        <div className="grid grid-cols-2 gap-1">
                          {products.map((p) => (
                            <Link key={p.slug} to={`/products/${p.slug}`} className="rounded px-3 py-2 text-sm font-semibold text-navy hover:bg-mist hover:text-brand">
                              {p.name}
                            </Link>
                          ))}
                        </div>
                        <Link to="/products" className="mt-2 block border-t border-slate-100 px-3 pt-3 text-sm font-bold text-brand">
                          View all products →
                        </Link>
                      </div>
                    </div>
                  )}
                  {menu === item.label && item.children && (
                    <div className="absolute left-0 top-full w-56 pt-2">
                      <div className="rounded-sm border border-slate-200 bg-white p-2 shadow-xl">
                        {item.children.map((c) => (
                          <Link key={c.to} to={c.to} className="block rounded px-3 py-2 text-sm font-semibold text-navy hover:bg-mist hover:text-brand">
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={link}>
                  {item.label}
                </NavLink>
              ),
            )}
            {authed && <button type="button" onClick={doLogout} className={`ml-3 ${logoutBtn}`}>Logout</button>}
          </nav>

          <div className="flex items-center gap-2">
            {!authed && <QuoteLink className="hidden rounded-sm bg-teal px-4 py-2.5 text-sm font-bold text-white hover:bg-teal/90 sm:inline-block">Request a Quote</QuoteLink>}
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded border border-slate-300 lg:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </Container>

        {mobileOpen && (
          <div id="mobile-nav" className="fixed inset-x-0 bottom-0 top-[104px] overflow-y-auto bg-white lg:hidden">
            <nav aria-label="Mobile" className="px-4 py-4">
              <ul className="space-y-1">
                {items.map((n) => (
                  <li key={n.to}>
                    <Link to={n.to} className="block rounded px-3 py-3 font-bold text-navy hover:bg-mist">{n.label}</Link>
                    {n.mega && (
                      <ul className="ml-3 border-l border-slate-200 pl-3">
                        {products.map((p) => (
                          <li key={p.slug}><Link to={`/products/${p.slug}`} className="block py-2 text-sm text-ink hover:text-brand">{p.name}</Link></li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              {authed && <button type="button" onClick={doLogout} className={`mt-4 block w-full py-3 ${logoutBtn}`}>Logout</button>}
              {!authed && <QuoteLink className="mt-4 block rounded-sm bg-teal px-4 py-3 text-center font-bold text-white">Request a Quote</QuoteLink>}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-extrabold tracking-wide text-white">IMSET</p>
          <p className="mt-3 text-sm leading-relaxed">
            Manufacturer, distributor and service provider of scientific laboratory equipment, with a focus on biosafety cabinets and controlled-airflow solutions.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-white">Products</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {products.map((p) => (
              <li key={p.slug}><Link to={`/products/${p.slug}`} className="hover:text-white">{p.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-white">Company</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/clients" className="hover:text-white">Our Clients</Link></li>
            <li><Link to="/industries" className="hover:text-white">Industries</Link></li>
            <li><Link to="/blog" className="hover:text-white">Blog & Articles</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            {services.slice(0, 3).map((s) => (
              <li key={s.id} className="pl-3 text-white/60">· {s.title}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-white">Contact</h2>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0" aria-hidden /> <a href={site.mapHref} target="_blank" rel="noopener noreferrer" aria-label={`View ${site.address} on Google Maps`} className="hover:text-white hover:underline">{site.address}</a></li>
            <li><a href={site.phoneHref} className="flex items-center gap-2 hover:text-white"><Phone size={16} aria-hidden /> {site.phone}</a></li>
            <li><a href={`mailto:${site.salesEmail}`} className="flex items-center gap-2 break-all hover:text-white"><Mail size={16} aria-hidden /> {site.salesEmail}</a></li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} IMSET. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-white">Terms and Conditions</Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}

function WhatsAppButton() {
  return (
    <a
      href={site.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with IMSET on WhatsApp"
      className="fixed bottom-4 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <EnquiryProvider>
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
    </EnquiryProvider>
  );
}
