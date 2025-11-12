
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const navigationItems = [
  { title: "HOME", url: createPageUrl("Home") },
  { title: "HOW TO NOMINATE", url: createPageUrl("HowItWorks") },
  { title: "ABOUT", url: createPageUrl("About") },
  { title: "SMILE WALL", url: createPageUrl("SmileWall") },
  { title: "GET INVOLVED", url: createPageUrl("GetInvolved") },
  { title: "CONTACT", url: createPageUrl("Contact") },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50" style={{ backgroundColor: '#1a2332' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to={createPageUrl("Home")} className="flex items-center gap-3">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69124a04cd9bb33794ad8809/85224424f_image.png"
                alt="AIM2YOUTH"
                className="h-14 w-auto"
              />
              <div className="text-white font-bold text-xl leading-tight">
                <div>PROJECT</div>
                <div>SMILE</div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navigationItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.url}
                  className="relative text-white font-medium text-sm hover:opacity-80 transition-opacity"
                >
                  {item.title}
                  {location.pathname === item.url && (
                    <div className="absolute -bottom-2 left-0 right-0 h-0.5" style={{ backgroundColor: '#00d4ff' }}></div>
                  )}
                </Link>
              ))}
              <Link to={createPageUrl("Nominate")}>
                <Button 
                  className="text-white font-bold text-sm px-6 py-2 hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: '#00d4ff' }}
                >
                  NOMINATE NOW
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="text-white">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72" style={{ backgroundColor: '#1a2332' }}>
                <div className="flex flex-col gap-4 mt-8">
                  {navigationItems.map((item) => (
                    <Link
                      key={item.title}
                      to={item.url}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-white font-medium text-sm py-3 px-4 hover:opacity-80 transition-opacity"
                    >
                      {item.title}
                    </Link>
                  ))}
                  <Link to={createPageUrl("Nominate")} onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full text-white font-bold" style={{ backgroundColor: '#00d4ff' }}>
                      NOMINATE NOW
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {children}
      </main>

      {/* Footer */}
      <footer className="py-12 mt-20" style={{ backgroundColor: '#1a2332' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69124a04cd9bb33794ad8809/85224424f_image.png"
                  alt="AIM2YOUTH"
                  className="h-10 w-auto"
                />
                <div className="text-white font-bold">
                  <div>PROJECT</div>
                  <div>SMILE</div>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed">
                Spreading smiles one at a time, bringing people closer through the simple power of connection.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
              <div className="flex flex-col gap-2">
                {navigationItems.slice(1, 5).map((item) => (
                  <Link
                    key={item.title}
                    to={item.url}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4 text-white">Connect With Us</h3>
              <p className="text-gray-300 mb-4">
                Join our movement to spread kindness and smiles.
              </p>
              <Link to={createPageUrl("Contact")}>
                <Button className="text-white font-bold" style={{ backgroundColor: '#00d4ff' }}>
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>© 2025 Project Smile. Made with care by youth, for everyone.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
