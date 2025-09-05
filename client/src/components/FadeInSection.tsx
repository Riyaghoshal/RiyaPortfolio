import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

interface FadeInSectionProps {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
  rootMargin?: string;
}

const FadeInSection = ({ 
  children, 
  className = "", 
  threshold = 0.1, 
  rootMargin = "0px 0px -50px 0px" 
}: FadeInSectionProps) => {
  const { elementRef, isVisible } = useIntersectionObserver({
    threshold,
    rootMargin
  });

  return (
    <div 
      ref={elementRef}
      className={`fade-in-section ${isVisible ? 'visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export default FadeInSection;
