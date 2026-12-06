import { motion } from "framer-motion";
import { FiEye, FiHeart, FiPlay } from "react-icons/fi";
import { SectionHeading } from "./ui";
import reel1Svg from "../assets/reel_1.svg";
import reel7 from "../assets/reel_7.png";
import reel3 from "../assets/reel3.png";
import reel5 from "../assets/reel5.png";
import reel4 from "../assets/reel4.png";
import reel6 from "../assets/reel6.png";

const featuredReels = [
  {
    id: "reel-1",
    badge: "🚀 Top Performer",
    title: "How I Got 3.6M Views in 48 Hours",
    views: "3.6M",
    likes: "228K",
    caption: "Learn why this reel exploded and how creators can replicate the format.",
    thumbnail: reel1Svg,
    instagramUrl: "https://www.instagram.com/reel/DTDZA8CAYMO/",
  },
  {
    id: "reel-2",
    badge: "⭐ Creator's Pick",
    title: "5 Editing Tricks for Instant Growth",
    views: "1.1M",
    likes: "52K",
    caption: "Swipe through the exact creative edits that boosted engagement fast.",
    thumbnail: reel7,
    instagramUrl: "https://www.instagram.com/reel/DTaK0lAAYGD/",
  },
  {
    id: "reel-3",
    badge: "📈 Most Viewed",
    title: "From Zero to 618K Reach Overnight",
    views: "618K",
    likes: "8.9K",
    caption: "The posting strategy that turned one clip into a creator funnel.",
    thumbnail: reel3,
    instagramUrl: "https://www.instagram.com/reel/DYaB1ukvy_T/",
  },
  {
    id: "reel-4",
    badge: "❤️ Fan Favorite",
    title: "The Hook That Kept Everyone Watching",
    views: "777K",
    likes: "9802",
    caption: "A look at the storytelling move that kept viewers glued.",
    thumbnail: reel5,
    instagramUrl: "https://www.instagram.com/reel/DZ2Zjpmh5V2/",
  },
  {
    id: "reel-5",
    badge: "🔥 Viral",
    title: "Reel Blueprint for Creator Growth",
    views: "173K",
    likes: "3901",
    caption: "A repeatable formula for high-retention short-form content.",
    thumbnail: reel4,
    instagramUrl: "https://www.instagram.com/reel/DUYjsGtD_mD/",
  },
  {
    id: "reel-6",
    badge: "⭐ Creator's Pick",
    title: "The Caption That Triggered Shares",
    views: "686K",
    likes: "43.1K",
    caption: "Why this caption made the reel feel personal and shareable.",
    thumbnail: reel6,
    instagramUrl: "https://www.instagram.com/reel/DSxRgJlAYnN/",
  },
];

const ReelCard = ({ reel, index }) => (
  <motion.a
    href={reel.instagramUrl}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    className="group relative block aspect-[9/14] overflow-hidden transition-colors duration-300 hover:border-primary/50 rounded-[1.75rem] border border-white/10 bg-plum shadow-card"
    initial={{ opacity: 0, y: 60, scale: 0.94 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    className="group relative block aspect-[9/14] overflow-hidden rounded-[1.75rem] border border-white/10 bg-plum shadow-card"
  >
    <img
      src={reel.thumbnail}
      alt={reel.title}
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

    <span className="absolute left-4 top-4 rounded-full bg-ink/60 px-3 py-1.5 text-xs font-semibold backdrop-blur-md">
      {reel.badge}
    </span>

    <span className="absolute left-1/2 top-[42%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/[0.15] backdrop-blur-md ring-1 ring-white/30 transition-colors duration-500 group-hover:bg-gradient-brand">
      <FiPlay className="ml-1 h-6 w-6 fill-white" />
    </span>

    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
    <span className="absolute left-1/2 top-[42%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/[0.15] backdrop-blur-md ring-1 ring-white/30 transition-all duration-500 group-hover:scale-110 group-hover:bg-gradient-brand">
      <FiPlay className="ml-1 h-6 w-6 fill-white" />
    </span>

    <div className="absolute inset-x-0 bottom-0 p-6">
      <div className="mb-3 flex gap-2 text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur">
          <FiEye /> {reel.views} Views
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur">
          <FiHeart /> {reel.likes} Likes
        </span>
      </div>
      <h3 className="font-display text-xl font-bold leading-tight sm:text-2xl">{reel.title}</h3>
      <p className="mt-2 max-h-0 overflow-hidden text-sm text-white/70 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
        {reel.caption}
      </p>
      <span className="mt-3 inline-block text-sm font-semibold text-secondary">Watch Reel →</span>
    </div>
  </motion.a>
);

const FeaturedReels = () => (
  <section id="featured-reels" className="relative py-20 sm:py-28">
    <div className="pointer-events-none absolute -top-10 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
    <div className="container-x relative">
      <SectionHeading
        eyebrow="Results"
        title="Featured"
        highlight="Reels"
        subtitle="Real content. Real growth. Explore some of my highest-performing Instagram Reels that have reached millions and helped creators grow."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuredReels.map((r, i) => (
          <ReelCard key={r.id} reel={r} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedReels;
