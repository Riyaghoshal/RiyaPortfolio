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
            Client Testimonials
          </h2>
          
          {/* Written Testimonials Section */}
          <div className="mb-16 max-w-3xl mx-auto">
            <div className="space-y-8">
              {/* Testimonial Space 1 */}
              <div className="bg-gradient-to-br from-card to-secondary border-2 border-primary/20 rounded-xl p-8 text-center">
                <div className="text-primary text-6xl mb-4">"</div>
                <p className="text-lg italic mb-6 min-h-[120px] flex items-center justify-center text-left text-[#fafafa] bg-[transparent]">Very few business owners actually understand the true power of email marketing. However, once you do, the nuances of actually executing it requires a specialised skillset. That's where Riya comes in. Her expertise shines in representing the client's voice into psychology based emails, specifically crafted to connect with the respective target audience. Plus, creating sequences, automations and segmentations that are fundamental to managing an efficient CRM. Highly recommended!</p>
                <div className="border-t border-border pt-4">
                  <h4 className="font-semibold text-[#fafafa] bg-[transparent]">Romit Jethwaney</h4>
                  <p className="text-sm text-[#6b7280] bg-[transparent]">Founder - High Ticket Society™</p>
                </div>
              </div>
              
              {/* Testimonial Space 2 */}
              <div className="bg-gradient-to-br from-card to-secondary border-2 border-primary/20 rounded-xl p-8 text-center">
                <div className="text-primary text-6xl mb-4">"</div>
                <p className="text-lg italic mb-6 min-h-[120px] flex items-center justify-center text-left text-[#fafafa] bg-[transparent]">Riya is a dedicated professional with her expertise in Email Marketing Services. She's a team player and easily gets integrated with the existing team. She's very clear with the approach, exceeds kpi's set and most importantly writes Brilliant emails using the content provided leading to more CTA's from prospects. She actively learns about the company and makes sure to get the job done. Would highly recommend her for your companies email marketing services. Thank you for your valuable work.</p>
                <div className="border-t border-border pt-4">
                  <h4 className="font-semibold text-[#fafafa] bg-[transparent]">Pranav VK</h4>
                  <p className="text-sm text-[#6b7280] bg-[transparent]">Founder - The Intraday Expert® & Clever Turtle</p>
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default Portfolio;
