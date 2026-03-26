import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: 'Features', href: '/#features', isHash: true },
      { label: 'Templates', href: '/#templates', isHash: true },
    ],
    resources: [
      { label: 'Documentation', href: '/docs', isHash: false },
    ],
    company: [
      { label: 'About', href: '/about', isHash: false },
      { label: 'Contact', href: '/contact', isHash: false },
      { label: 'Privacy', href: '/privacy', isHash: false },
      { label: 'Terms', href: '/terms', isHash: false },
    ],
  };

  const handleHashLink = (e, href) => {
    const hashIndex = href.indexOf('#');
    if (hashIndex !== -1) {
      const path = href.substring(0, hashIndex);
      const hash = href.substring(hashIndex);
      
      // If we're not on the home page, navigate there first
      if (window.location.pathname !== path && path !== '/') {
        return; // Let default navigation handle it
      }
      
      e.preventDefault();
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else if (window.location.pathname !== '/') {
        window.location.assign(href);
      }
    }
  };

  const renderLink = (link) => {
    if (link.isHash) {
      return (
        <a
          href={link.href}
          onClick={(e) => handleHashLink(e, link.href)}
          className="text-sm text-gray-400 hover:text-white transition-colors"
        >
          {link.label}
        </a>
      );
    }
    
    return (
      <Link
        to={link.href}
        className="text-sm text-gray-400 hover:text-white transition-colors"
      >
        {link.label}
      </Link>
    );
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">PageBind</h1>
                <p className="text-[10px] text-gray-400 font-medium tracking-wide uppercase">AI-Powered</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Transform your ideas into beautifully formatted ebooks with AI. 
              Professional templates, intelligent formatting, and instant PDF generation.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Product
            </h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  {renderLink(link)}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  {renderLink(link)}
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  {renderLink(link)}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {currentYear} PageBind. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Made with ❤️ by Mohammed
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
