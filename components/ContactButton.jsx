import { content } from "@/constants/content";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ContactButton({ className, variant = "default", size = "default" }) {
  return (
    <a
      href={content.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant, size }), "px-8 py-5 text-base font-semibold", className)}
    >
      {content.hero.cta}
    </a>
  );
}
