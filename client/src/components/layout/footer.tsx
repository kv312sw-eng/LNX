import { Link } from "wouter";
import { SiX, SiTelegram, SiDiscord, SiGithub } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="bg-darker-blue text-white py-16 border-t border-dark-gray/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-gold-accent to-accent-purple rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-darker-blue font-bold text-xl">L</span>
              </div>
              <div className="text-2xl font-bold">
                Lera<span className="text-gold-accent">Token</span>
              </div>
            </div>
            <p className="text-gray-400 mb-6">
              Revolutionary ERC-20 token built for the future of decentralized finance.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-gold-accent transition-colors"
                data-testid="footer-twitter-link"
              >
                <SiX className="text-xl" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gold-accent transition-colors"
                data-testid="footer-telegram-link"
              >
                <SiTelegram className="text-xl" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gold-accent transition-colors"
                data-testid="footer-discord-link"
              >
                <SiDiscord className="text-xl" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-gold-accent transition-colors"
                data-testid="footer-github-link"
              >
                <SiGithub className="text-xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 hover:text-gold-accent transition-colors"
                  data-testid="footer-link-home"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/token-info"
                  className="text-gray-400 hover:text-gold-accent transition-colors"
                  data-testid="footer-link-token-info"
                >
                  Token Info
                </Link>
              </li>
              <li>
                <Link
                  href="/roadmap"
                  className="text-gray-400 hover:text-gold-accent transition-colors"
                  data-testid="footer-link-roadmap"
                >
                  Roadmap
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="text-gray-400 hover:text-gold-accent transition-colors"
                  data-testid="footer-link-team"
                >
                  Team
                </Link>
              </li>
              <li>
                <Link
                  href="/community"
                  className="text-gray-400 hover:text-gold-accent transition-colors"
                  data-testid="footer-link-community"
                >
                  Community
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold mb-6">Resources</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/documentation"
                  className="text-gray-400 hover:text-gold-accent transition-colors"
                  data-testid="footer-link-whitepaper"
                >
                  White Paper
                </Link>
              </li>
              <li>
                <Link
                  href="/documentation"
                  className="text-gray-400 hover:text-gold-accent transition-colors"
                  data-testid="footer-link-documentation"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-gold-accent transition-colors"
                  data-testid="footer-link-smart-contract"
                >
                  Smart Contract
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-gold-accent transition-colors"
                  data-testid="footer-link-audit-report"
                >
                  Audit Report
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                  data-testid="footer-link-faq"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact</h3>
            <ul className="space-y-3">
              <li className="text-gray-400 flex items-center">
                <span>info@leratoken.com</span>
              </li>
              <li className="text-gray-400 flex items-center">
                <span>support@leratoken.com</span>
              </li>
              <li className="text-gray-400 flex items-center">
                <span>partners@leratoken.com</span>
              </li>
              <li className="text-gray-400 flex items-center">
                <span>press@leratoken.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 flex flex-col lg:flex-row justify-between items-center">
          <div className="text-gray-400 text-center lg:text-left mb-4 lg:mb-0">
            © 2025 LeraToken. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center lg:justify-end space-x-6 text-sm">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
              data-testid="footer-link-terms"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
              data-testid="footer-link-privacy"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
              data-testid="footer-link-legal"
            >
              Legal Disclaimer
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
              data-testid="footer-link-cookies"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
