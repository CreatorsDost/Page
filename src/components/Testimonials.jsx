import { arman, manish, pavan, shweta } from "../assets";
import { SectionHeading, Reveal } from "./ui";
import { findCreatorByInstagram } from "../constants/creators";

const testimonials = [
  {
    id: 1,
    name: "Arman Gupta",
    instagramUrl: "https://www.instagram.com/iitwitharmaan",
    followers: "21K",
    role: "Software Engineer | Gurugram",
    image: arman,
    text: "I've wanted to start creating content for over a year, but I never had time to research topics or write scripts after work. CreatorsDost gave me a clear content plan every week, and all I had to do was record. The process became effortless.",
  },
  {
    id: 2,
    name: "Manish Gupta",
    instagramUrl: "https://www.instagram.com/manishgupta_motivation",
    followers: "6K",
    role: "Teacher | Chandigarh",
    image: manish,
    text: "The biggest difference was the strategy. Instead of random content ideas, every post had a purpose. My LinkedIn profile became much more active, and I finally started posting consistently.",
  },
  {
    id: 3,
    name: "Shweta Arora",
    instagramUrl: "https://www.instagram.com/iit_shwetaaa28",
    followers: "23K",
    role: "Fashion & Lifestyle Creator",
    image: shweta,
    text: "CreatorsDost has made content creation feel much more organized. Whenever I get stuck, they come up with fresh concepts and make the whole content planning process much easier. Their script suggestions, creative inputs and consistency-focused approach make it much easier to grow your personal brand without constantly wondering what to post next.",
  },
  {
    id: 4,
    name: "Pavan",
    instagramUrl: "",
    followers: "4K",
    role: "Student(IIT Delhi) & Aspiring Creator",
    image: pavan,
    text: "CreatorsDost bhai crazzzzyyyy hai. Matlab saara kuch provide kar rahe hai even brand promotions bhi :) Mujeh kuch bhi karne ki tension nahi hai. Bas content create karna hai aur upload karna hai. CreatorsDost is the best platform for creators. I am loving it.",
  },
];

// Follower count comes from the creator roster (src/constants/creators.js)
// when the Instagram link matches, so both sections always show the same
// number. `followers` above is only a fallback for people not on the roster.
const followersFor = (t) => findCreatorByInstagram(t.instagramUrl)?.stats.followers || t.followers;

const Card = ({ t }) => (
  <figure className="gradient-border relative flex w-[82vw] shrink-0 flex-col rounded-3xl border border-white/10 bg-plum p-7 xs:w-[24rem]">
    <span className="absolute right-6 top-3 font-display text-7xl leading-none text-primary/20">"</span>
    <div className="mb-4 flex gap-1 text-secondary">{"★★★★★"}</div>
    <blockquote className="flex-1 leading-relaxed text-white/80">{t.text}</blockquote>
    <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
      <img src={t.image} alt={t.name} className="h-11 w-11 rounded-full object-cover ring-2 ring-primary/40" />
      <div>
        <p className="text-sm font-semibold">
          {t.name}
          {followersFor(t) && ` (${followersFor(t)} Followers)`}
        </p>
        <p className="text-sm font-semibold">{t.name}</p>
        <p className="text-xs text-white/50">{t.role}</p>
      </div>
    </figcaption>
  </figure>
);

const Testimonials = () => (
  <section id="testimonials" className="relative overflow-hidden py-20 sm:py-28">
    <div className="container-x">
      <SectionHeading
        eyebrow="Testimonials"
        title="Creators Love"
        highlight="CreatorsDost"
        subtitle="Join thousands of creators who are scaling their personal brands"
      />
    </div>
    <Reveal y={30}>
      <div className="marquee-pause relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent sm:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent sm:w-40" />
        <div className="flex overflow-hidden">
          <div className="flex w-max animate-marquee-slow items-stretch gap-6 pr-6">
            {[...testimonials, ...testimonials].map((t, i) => (
              <Card key={`${t.id}-${i}`} t={t} />
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);

export default Testimonials;
