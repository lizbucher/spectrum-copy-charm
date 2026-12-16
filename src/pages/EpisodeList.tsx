import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/content/blogPosts";
import { EPISODE_MODES, type EpisodeMode } from "./EpisodePage";

// List pages: /watch (all videos), /listen (all audio), /blog (all written posts).
const COPY: Record<EpisodeMode, { title: string; intro: string; cta: string }> = {
  watch: { title: "Videos", intro: "Every episode on video. Rather listen or read? Each one links to the audio and the blog post.", cta: "Watch" },
  listen: { title: "Audio", intro: "Every episode to listen to. Rather watch or read? Each one links to the video and the blog post.", cta: "Listen" },
  read: { title: "Blog", intro: "Every episode, written out. Rather watch or listen? Each post links to the video and the audio.", cta: "Read the post" },
};

const formatDate = (s: string) =>
  new Date(s + "T12:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export const EpisodeCards = ({ mode }: { mode: EpisodeMode }) => {
  const self = EPISODE_MODES.find((m) => m.mode === mode)!;
  const others = EPISODE_MODES.filter((m) => m.mode !== mode);
  return (
    <div className={`max-w-5xl mx-auto grid gap-8 ${blogPosts.length > 1 ? "md:grid-cols-2" : "max-w-md"}`}>
      {blogPosts.map((post) => (
        <div key={post.slug} className="overflow-hidden rounded-2xl bg-background shadow-sm hover:shadow-md transition-shadow">
          <a href={self.path(post.slug)} className="group block">
            <div className="aspect-video overflow-hidden">
              <img src={post.image} alt={post.title} className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-300" />
            </div>
            <div className="px-6 pt-6">
              <p className="text-xs font-body uppercase tracking-wide text-foreground/50 mb-2">
                {formatDate(post.date)} · {post.durationLabel}
              </p>
              <h2 className="text-xl font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{post.title}</h2>
              <p className="font-body text-foreground/70 text-sm leading-relaxed line-clamp-3">{post.description}</p>
            </div>
          </a>
          <div className="flex flex-wrap items-center gap-3 px-6 pb-6 pt-4">
            <a href={self.path(post.slug)} className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-body font-medium text-primary-foreground hover:opacity-90">
              <self.icon size={15} /> {COPY[mode].cta}
            </a>
            {others.map((o) => (
              <a key={o.mode} href={o.path(post.slug)} className="flex items-center gap-1.5 text-sm font-body text-foreground/60 hover:text-primary">
                <o.icon size={15} /> {o.short}
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const EpisodeList = ({ mode }: { mode: EpisodeMode }) => {
  useEffect(() => {
    document.title = `${COPY[mode].title} | Femme on the Spectrum`;
  }, [mode]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="pt-32 md:pt-40 pb-10 bg-section-warm">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">{COPY[mode].title}</h1>
          <p className="text-base md:text-lg font-body text-foreground/70 max-w-2xl mx-auto">{COPY[mode].intro}</p>
        </div>
      </section>
      <section className="section-padding bg-section-warm">
        <EpisodeCards mode={mode} />
        {mode === "watch" && (
          <p className="mt-10 text-center font-body text-foreground/70">
            More on{" "}
            <a className="text-primary underline underline-offset-2" href="https://www.youtube.com/@femmeonthespectrum" target="_blank" rel="noopener noreferrer">
              our YouTube channel
            </a>
            .
          </p>
        )}
      </section>
      <Footer />
    </div>
  );
};

export default EpisodeList;
