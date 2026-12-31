import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { CTAButton } from "@/components/CTAButton";
import type { ButtonProps } from "@/components/ui/button";
import { companyInfo } from "@/data/companyData";
import { cn } from "@/lib/utils";

interface EmailButtonProps {
  subject?: string;
  className?: string;
  variant?: "floating" | "inline" | "full";
  size?: ButtonProps["size"];
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
}

export function EmailButton({ subject, className, variant = "inline", size = "default", onClick }: EmailButtonProps) {
  const [isVisible, setIsVisible] = useState(false);
  const href = `mailto:${companyInfo.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

  useEffect(() => {
    if (variant !== "floating") return;
    const handleScroll = () => setIsVisible(window.scrollY > 200);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [variant]);

  if (variant === "floating") {
    if (!isVisible) return null;
    return (
      <CTAButton href={href} size="icon" onClick={onClick} aria-label="Email our export team"
        className={cn("fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg", className)}>
        <Mail className="h-6 w-6" aria-hidden="true" />
      </CTAButton>
    );
  }

  return (
    <CTAButton href={href} size={size} onClick={onClick}
      className={cn("min-h-[48px] min-w-[48px]", variant === "full" && "w-full sm:w-auto", className)}>
      <Mail className="h-5 w-5" aria-hidden="true" />
      Email us
    </CTAButton>
  );
}