import FadeInSection from "./FadeInSection";
import { Mail, TrendingUp, Users } from "lucide-react";

const Services = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const services = [
    {
      icon: Mail,
      title: "Email Automation",
      description: "Create sophisticated email sequences that nurture leads automatically, turning prospects into customers while you sleep."
    },
    {
      icon: TrendingUp,
      title: "Conversion Optimization",
      description: "Analyze and optimize your email funnels to maximize conversion rates and increase revenue per subscriber."
    },
    {
      icon: Users,
      title: "Lead Nurturing",
      description: "Build relationships with your prospects through strategic email campaigns that educate, engage, and convert."
    }
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <FadeInSection>
          <h2 className="text-4xl font-bold mb-12 text-center text-foreground" data-testid="services-title">
            Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-card rounded-xl p-6 border border-border card-hover glow-effect"
                data-testid={`service-card-${index}`}
              >
                <div className="text-primary text-3xl mb-4">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4 text-card-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button 
              onClick={scrollToContact}
              className="btn-primary inline-block px-10 py-4 rounded-lg text-primary-foreground font-semibold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg"
              data-testid="cta-consultation"
            >
              Book a Free Consultation
            </button>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default Services;
