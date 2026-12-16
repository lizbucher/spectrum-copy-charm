import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Play, Headphones, BookOpen, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NotFound from "./NotFound";
import { getPostBySlug } from "@/content/blogPosts";

// One episode, three separate pages: /blog/:slug (read), /listen/:slug (audio), /watch/:slug (video).
// Each page links to the other two.
export type EpisodeMode = "read" | "listen" | "watch";

export const EPISODE_MODES: { mode: EpisodeMode; label: string; short: string; icon: typeof Play; path: (slug: string) => string }[] = [
  { mode: "read", label: "Read the blog", short: "Read", icon: BookOpen, path: (s) => `/blog/${s}` },
  { mode: "listen", label: "Listen to the audio", short: "Listen", icon: Headphones, path: (s) => `/listen/${s}` },
  { mode: "watch", label: "Watch the video", short: "Watch", icon: Play, path: (s) => `/watch/${s}` },
];

const formatDate = (s: string) =>
  new Date(s + "T12:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

const WayButton = ({ href, icon: Icon, label }: { href: string; icon: typeof Play; label: string }) => (
  <a
    href={href}
    className="flex items-center gap-2 rounded-full border border-foreground/15 bg-background px-5 py-2.5 text-sm font-body font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
  >
    <Icon size={18} /> {label}
  </a>
);

const OtherWays = ({ slug, mode }: { slug: string; mode: EpisodeMode }) => (
  <div className="flex flex-wrap items-center gap-3">
    <span className="text-sm font-body text-foreground/60">Prefer another way?</span>
    {EPISODE_MODES.filter((m) => m.mode !== mode).map((m) => (
      <WayButton key={m.mode} href={m.path(slug)} icon={m.icon} label={m.label} />
    ))}
  </div>
);

const EpisodePage = ({ mode }: { mode: EpisodeMode }) => {
  const { slug = "" } = useParams();
  const post = getPostBySlug(slug);

  useEffect(() => {
    if (post) {
      const suffix = mode === "listen" ? " (Audio)" : mode === "watch" ? " (Video)" : "";
      document.title = `${post.title}${suffix} | Femme on the Spectrum`;
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute("content", post.description);
    }
  }, [post, mode]);

  if (!post) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <article>
        <header className="pt-32 md:pt-40 pb-8 bg-section-warm">
          <div className="max-w-3xl mx-auto px-6">
            <a
              href={mode === "read" ? "/blog" : "/episodes"}
              className="inline-flex items-center gap-1 text-sm font-body text-foreground/60 hover:text-primary mb-6"
            >
              <ArrowLeft size={16} /> {mode === "read" ? "All blog posts" : "All episodes"}
            </a>
            <p className="text-xs font-body uppercase tracking-wide text-foreground/50 mb-3">
              {mode === "read" ? "Blog" : mode === "listen" ? "Audio" : "Video"} · {formatDate(post.date)} · {post.durationLabel} · with Liz Bucher
            </p>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-foreground leading-tight mb-5">{post.title}</h1>
            <p className="text-lg font-body text-foreground/75 leading-relaxed mb-7">{post.description}</p>
            <OtherWays slug={post.slug} mode={mode} />
          </div>
        </header>

        {mode === "watch" && (
          <section className="bg-section-warm pb-16">
            <div className="max-w-sm mx-auto px-6">
              <div className="aspect-[9/16] w-full overflow-hidden rounded-2xl shadow-md bg-black">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube-nocookie.com/embed/${post.youtubeId}`}
                  title={post.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <p className="mt-4 text-center text-sm font-body text-foreground/60">
                <a className="underline underline-offset-2 hover:text-primary" href={`https://youtu.be/${post.youtubeId}`} target="_blank" rel="noopener noreferrer">
                  Watch on YouTube
                </a>{" "}
                and subscribe for new episodes.
              </p>
            </div>
          </section>
        )}

        {mode === "listen" && (
          <section className="bg-section-warm pb-16">
            <div className="max-w-3xl mx-auto px-6">
              <div className="flex flex-col md:flex-row items-center gap-6 rounded-2xl bg-background p-6 shadow-sm">
                <img src={post.image} alt="" className="w-full md:w-64 rounded-xl" />
                <div className="w-full">
                  <p className="font-display font-bold text-foreground mb-3 flex items-center gap-2">
                    <Headphones size={18} /> Listen now
                  </p>
                  <audio controls preload="metadata" className="w-full" src={post.audioSrc}>
                    Your browser doesn't support audio playback. <a href={post.audioSrc}>Download the episode</a>.
                  </audio>
                  <p className="mt-3 text-sm font-body text-foreground/60">
                    Also on{" "}
                    <a className="underline underline-offset-2 hover:text-primary" href="https://podcasts.apple.com/us/podcast/femme-on-the-spectrum/id1772577762" target="_blank" rel="noopener noreferrer">Apple Podcasts</a>{" "}
                    and{" "}
                    <a className="underline underline-offset-2 hover:text-primary" href="https://open.spotify.com/show/033hNyynBYWKL9tLmU7P9K" target="_blank" rel="noopener noreferrer">Spotify</a>.
                  </p>
                </div>
              </div>
              <div className="mt-8 rounded-2xl bg-background p-6">
                <p className="font-display font-bold text-foreground mb-3">In this episode</p>
                <ul className="list-disc pl-5 space-y-1.5 font-body text-foreground/80">
                  {post.takeaways.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </div>
          </section>
        )}

        {mode === "read" && (
          <section className="bg-background py-12">
            <div className="max-w-3xl mx-auto px-6">
              <img src={post.image} alt="" className="w-full rounded-2xl mb-10" />
              <div className="rounded-2xl bg-section-warm p-6 mb-10">
                <p className="font-display font-bold text-foreground mb-3">In this episode</p>
                <ul className="list-disc pl-5 space-y-1.5 font-body text-foreground/80">
                  {post.takeaways.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>

              <div className="font-body text-foreground/85 text-[1.05rem] leading-relaxed">
                {post.sections.map((s) => (
                  <section key={s.heading} className="mb-10">
                    <h2 className="text-2xl font-display font-bold text-foreground mb-4">{s.heading}</h2>
                    {s.paragraphs.map((p, i) => <p key={i} className="mb-4">{p}</p>)}
                    {s.list && (
                      <ol className="list-decimal pl-6 space-y-3">
                        {s.list.map((li, i) => <li key={i}>{li}</li>)}
                      </ol>
                    )}
                  </section>
                ))}
              </div>

              <div className="my-10 rounded-2xl bg-section-warm p-6">
                <OtherWays slug={post.slug} mode={mode} />
              </div>

              <div className="border-t border-foreground/10 pt-8">
                <h2 className="text-lg font-display font-bold text-foreground mb-3">Sources</h2>
                <ul className="space-y-2 font-body text-sm">
                  {post.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm font-body text-foreground/60">
                  This episode shares personal experience and research. It isn't medical advice. Talk with your doctor about
                  perimenopause, menopause, ADHD or autism treatment.
                </p>
              </div>
            </div>
          </section>
        )}
      </article>

      <Footer />
    </div>
  );
};

export default EpisodePage;
