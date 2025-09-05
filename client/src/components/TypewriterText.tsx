import { useTypewriter } from "@/hooks/use-typewriter";

interface TypewriterTextProps {
  words: string[];
  className?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  delaySpeed?: number;
}

const TypewriterText = ({ 
  words, 
  className = "", 
  typeSpeed = 100, 
  deleteSpeed = 50, 
  delaySpeed = 2000 
}: TypewriterTextProps) => {
  const displayText = useTypewriter({ words, typeSpeed, deleteSpeed, delaySpeed });
  
  return (
    <span className={className} data-testid="typewriter-text">
      {displayText}
    </span>
  );
};

export default TypewriterText;
