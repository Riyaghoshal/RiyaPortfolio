import TypewriterText from "./TypewriterText";

import Generated_Image_September_05__2025___6_03PM from "@assets/Generated Image September 05, 2025 - 6_03PM.jpeg";

const Hero = () => {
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

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <img 
            src={Generated_Image_September_05__2025___6_03PM} 
            alt="Riya Ghoshal - Professional headshot" 
            className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-primary/20 ml-[300px] mr-[300px]"
            data-testid="profile-image"
          />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground" data-testid="hero-name">
          Riya Ghoshal
        </h1>
        
        <div className="text-xl md:text-2xl text-muted-foreground mb-4" data-testid="hero-subtitle">
          Chartered Accountant turned Email Marketing Specialist
        </div>
        
        <div className="text-2xl md:text-3xl font-semibold mb-8 h-16 flex items-center justify-center flex-wrap" data-testid="hero-tagline">
          <span className="text-foreground">I Help Businesses </span>
          <TypewriterText 
            words={['Convert', 'Nurture', 'Transform', 'Optimize']}
            className="text-primary typewriter ml-2 inline-block min-w-[200px] text-left"
            typeSpeed={100}
            deleteSpeed={60}
            delaySpeed={2500}
          />
          <span className="text-foreground">, Not Just Collect, Leads</span>
        </div>
        
        <button 
          onClick={scrollToContact}
          className="btn-primary inline-block px-10 py-4 rounded-lg text-primary-foreground font-semibold text-lg hover:scale-105 transform transition-all duration-300 shadow-lg glow-effect"
          data-testid="cta-audit-call"
        >
          Book a Free Email Audit Call
        </button>
      </div>
    </section>
  );
};

export default Hero;
