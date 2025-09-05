import FadeInSection from "./FadeInSection";

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <FadeInSection>
          <h2 className="text-4xl font-bold mb-8 text-center text-foreground" data-testid="about-title">
            About Me
          </h2>
          <div className="bg-card rounded-xl p-8 border border-border" data-testid="about-content">
            <p className="text-lg leading-relaxed text-card-foreground mb-6">
              With a background in Chartered Accountancy and a passion for digital marketing, I've discovered my true calling in email marketing and lead conversion. I don't just help businesses collect leads—I help them transform those leads into loyal customers through strategic nurturing and conversion optimization.
            </p>
            <p className="text-lg leading-relaxed text-card-foreground">
              My analytical background gives me a unique edge in understanding customer behavior and creating data-driven email campaigns that deliver measurable results. I specialize in building automated email sequences that guide prospects through their buyer's journey, ensuring no opportunity is left behind.
            </p>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default About;
