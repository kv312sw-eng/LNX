import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/token-info", label: "Token Info" },
    { href: "/trading", label: "Trading" },
    { href: "/documentation", label: "Docs" },
    { href: "/roadmap", label: "Roadmap" },
    { href: "/team", label: "Team" },
    { href: "/community", label: "Community" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-darker-blue/98 backdrop-blur-md shadow-2xl fixed w-full z-50 transition-all duration-300 border-b border-dark-gray/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="logo-link">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-gold-accent to-accent-purple rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-darker-blue font-bold text-lg lg:text-xl">L</span>
            </div>
            <div className="text-xl lg:text-2xl font-bold text-white">
              Lera<span className="text-gold-accent">Token</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-medium transition-colors ${
                  location === item.href
                    ? "text-gold-accent"
                    : "text-gray-300 hover:text-gold-accent"
                }`}
                data-testid={`nav-link-${item.label.toLowerCase().replace(" ", "-")}`}
              >
                {item.label}
              </Link>
            ))}
            <Button
              className="bg-gradient-to-r from-gold-accent to-accent-purple text-darker-blue px-6 py-2 rounded-full font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-gold-accent/20"
              data-testid="buy-lera-button"
            >
              Buy LERA
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-300 hover:text-gold-accent"
                  data-testid="mobile-menu-button"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-dark-gray border-l border-medium-gray">
                <div className="flex flex-col space-y-4 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block px-3 py-2 font-medium transition-colors ${
                        location === item.href
                          ? "text-gold-accent"
                          : "text-gray-300 hover:text-gold-accent"
                      }`}
                      onClick={() => setIsOpen(false)}
                      data-testid={`mobile-nav-link-${item.label.toLowerCase().replace(" ", "-")}`}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Button
                    className="w-full mt-4 bg-gradient-to-r from-gold-accent to-accent-purple text-darker-blue px-6 py-3 rounded-full font-semibold border border-gold-accent/20"
                    onClick={() => setIsOpen(false)}
                    data-testid="mobile-buy-lera-button"
                  >
                    Buy LERA
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
