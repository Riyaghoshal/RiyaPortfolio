import FadeInSection from "./FadeInSection";

const Portfolio = () => {
  const testimonials = [
    {
      initial: "S",
      name: "Sarah Chen",
      position: "CEO, TechStart Solutions",
      quote: "Riya transformed our email marketing from a cost center to our highest ROI channel. Our conversion rate increased by 340% in just 3 months."
    },
    {
      initial: "M",
      name: "Marcus Rodriguez",
      position: "Founder, Digital Growth Agency",
      quote: "Working with Riya was a game-changer. She doesn't just send emails—she builds relationships that convert. Our client retention improved by 65%."
    },
    {
      initial: "J",
      name: "Jennifer Walsh",
      position: "Career Coach & Speaker",
      quote: "Riya helped me automate my entire sales process using just a Google Doc and strategic email sequences. My revenue tripled while I focused on delivering value during my live events."
    },
    {
      initial: "D",
      name: "David Park",
      position: "E-commerce Director",
      quote: "The email automation system Riya built for us converts leads into customers 24/7. We went from collecting leads to actually nurturing them into loyal buyers."
    }
  ];

  const clientStories = [
    {
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
      title: "Career Coach Sales Automation",
      description: "Transformed a career coach's manual sales process by automating lead nurturing using a simple Google Doc system alongside live 3-day events. Reduced client effort while boosting conversions through strategic email sequences.",
      result: "3x Revenue Increase"
    },
    {
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
      title: "E-commerce Optimization",
      description: "Redesigned email funnels for an online retailer, implementing behavioral triggers and personalized product recommendations.",
      result: "+420% Open Rates"
    },
    {
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=300",
      title: "SaaS Lead Conversion",
      description: "Built a sophisticated drip campaign for a B2B SaaS platform, focusing on trial-to-paid conversions and user onboarding.",
      result: "+190% Trial Conversions"
    }
  ];

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeInSection>
          <h2 className="text-4xl font-bold mb-12 text-center text-foreground" data-testid="portfolio-title">
            Client Success Stories
          </h2>
          
          {/* Written Testimonials Section */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-8 text-center text-foreground">Client Testimonials</h3>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Testimonial Space 1 */}
              <div className="bg-gradient-to-br from-card to-secondary border-2 border-primary/20 rounded-xl p-8 text-center">
                <div className="text-primary text-6xl mb-4">"</div>
                <p className="text-lg text-card-foreground italic mb-6 min-h-[120px] flex items-center justify-center">
                  [Your written testimonial will go here - Replace this text with your client's testimonial]
                </p>
                <div className="border-t border-border pt-4">
                  <h4 className="font-semibold text-[#fafafa] bg-[transparent]">Romit Jethwaney</h4>
                  <p className="text-sm text-[#6b7280] bg-[transparent]">Founder - High Ticket Society™</p>
                </div>
              </div>
              
              {/* Testimonial Space 2 */}
              <div className="bg-gradient-to-br from-card to-secondary border-2 border-primary/20 rounded-xl p-8 text-center">
                <div className="text-primary text-6xl mb-4">"</div>
                <p className="text-lg text-card-foreground italic mb-6 min-h-[120px] flex items-center justify-center">
                  [Your second written testimonial will go here - Replace this text with your client's testimonial]
                </p>
                <div className="border-t border-border pt-4">
                  <h4 className="font-semibold text-card-foreground">[Client Name]</h4>
                  <p className="text-muted-foreground text-sm">[Title, Company]</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Previous Testimonials */}
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="testimonial-card rounded-xl p-6 card-hover glow-effect"
                data-testid={`testimonial-${index}`}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {testimonial.initial}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-semibold text-card-foreground">{testimonial.name}</h4>
                    <p className="text-muted-foreground text-sm">{testimonial.position}</p>
                  </div>
                </div>
                <p className="text-card-foreground italic mb-4">
                  "{testimonial.quote}"
                </p>
                <div className="text-primary text-sm">★★★★★</div>
              </div>
            ))}
          </div>

          {/* Client Story Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clientStories.map((story, index) => (
              <div 
                key={index}
                className="bg-card rounded-xl overflow-hidden border border-border card-hover glow-effect"
                data-testid={`client-story-${index}`}
              >
                <img 
                  src={story.image} 
                  alt={story.title}
                  className="w-full h-48 object-cover" 
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">
                    {story.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {story.description}
                  </p>
                  <span className="text-primary font-semibold">
                    {story.result}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default Portfolio;
