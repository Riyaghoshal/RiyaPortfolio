import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Contact />
      
      {/* Footer */}
      <footer className="py-12 border-t border-border bg-card/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* About Section */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Riya Ghoshal</h3>
              <p className="text-muted-foreground text-sm">
                Chartered Accountant turned Email Marketing Specialist. Transforming leads into loyal customers through strategic email automation.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About</a></li>
                <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</a></li>
                <li><a href="#portfolio" className="text-muted-foreground hover:text-primary transition-colors">Testimonials</a></li>
                <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            
            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Contact</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>support@riyaghoshal.com</p>
                <p>New York, NY</p>
              </div>
            </div>
          </div>
          
          {/* Legal Links */}
          <div className="border-t border-border pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex flex-wrap justify-center md:justify-start space-x-6 text-sm">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="privacy-policy">Privacy Policy</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="terms-service">Terms of Service</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="cookie-policy">Cookie Policy</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="data-protection">Data Protection</a>
              </div>
              <p className="text-muted-foreground text-sm text-center md:text-right">
                © 2024 Riya Ghoshal. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
