import { Facebook, Instagram, Youtube } from "lucide-react";

// TikTok has no lucide brand icon, so this is a small inline SVG in the same 24x24 style.
const TikTokIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);
import hostPortrait from "@/assets/host-portrait.png";

const MeetHostSection = () => {
  return (
    <section className="section-padding bg-section-sage">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-12 fade-in">
          Meet Your Host
        </h2>

        <div className="grid md:grid-cols-[1fr_1.5fr_auto] gap-8 md:gap-12 items-center">
          {/* Portrait */}
          <div className="fade-in fade-in-delay-1">
            <img
              src={hostPortrait}
              alt="Elizabeth Bucher"
              className="w-full max-w-xs mx-auto rounded-2xl"
            />
          </div>

          {/* Bio text */}
          <div className="fade-in fade-in-delay-2">
            <div className="w-12 h-0.5 bg-primary mb-6" />
            <p className="text-base font-body text-foreground leading-relaxed">
              Hi, I'm Elizabeth. I'm a seeker of truth, a lover of dance, a mom to my son Max, and—as it turns out—very, very autistic. For years, I thought I was just 'intense' or 'difficult,' when really, my brain was just running a much more interesting operating system. I created this space for the women who have been called 'too much' or 'too blunt' for simply stating the facts. Expect deep dives into the autistic psyche, a healthy dose of sarcasm, and a complete refusal to settle for anything less than the truth. I'm here to help you realize that your 'red flags' are actually just your finely tuned discernment.
            </p>
          </div>

          {/* Name + Social */}
          <div className="fade-in fade-in-delay-3 text-center md:text-left">
            <p className="text-xs font-body text-muted-foreground uppercase tracking-wider mb-1">Host</p>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight mb-4">
              liz<br />Bucher
            </h3>
            <div className="flex gap-3 justify-center md:justify-start">
              <a href="https://www.facebook.com/215984134929037" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors"><Facebook size={18} /></a>
              <a href="https://www.instagram.com/femme_onthe_spectrum/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors"><Instagram size={18} /></a>
              <a href="https://www.youtube.com/@femmeonthespectrum" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-muted-foreground hover:text-primary transition-colors"><Youtube size={18} /></a>
              <a href="https://www.tiktok.com/@femmeonthespectrum" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-muted-foreground hover:text-primary transition-colors"><TikTokIcon size={18} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetHostSection;
