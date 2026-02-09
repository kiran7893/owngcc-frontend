import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Hero } from "@/components/landing/hero";
import { FeatureCard } from "@/components/landing/feature-card";
import { TestimonialCard } from "@/components/landing/testimonial-card";

const features = [
  {
    title: "Verified Employers",
    description:
      "Enterprises vetted for quality hiring and high-impact roles.",
  },
  {
    title: "Skills-first Matching",
    description:
      "Profiles matched by skills, projects & aptitude, not just degrees.",
  },
  {
    title: "Fast Shortlists",
    description:
      "Streamlined evaluation — faster interviews for qualified students.",
  },
];

const howItWorks = [
  {
    title: "Create a standout profile",
    description:
      "Upload work, add projects and skills, and highlight your achievements with clean, recruiter-focused cards.",
  },
  {
    title: "Get matched to roles",
    description:
      "Employers search by skills and project evidence — you get fair, transparent shortlists.",
  },
  {
    title: "Interview & hire",
    description:
      "Enterprise-grade process with clear feedback and protected candidate data.",
  },
];

const testimonials = [
  {
    name: "Maria Smantha",
    role: "Web Developer",
    quote:
      "OwnGCC helped me get noticed by top companies — the skills-first profile made all the difference.",
    rating: 4,
  },
  {
    name: "Priya Sharma",
    role: "Data Analyst",
    quote:
      "The onboarding was smooth and I got interview calls within a week of completing my profile.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Backend Engineer",
    quote:
      "Finally a platform that values my projects over my GPA. Got placed in 3 weeks.",
    rating: 4,
  },
];

const partners = [
  "/logo.png",
  "/test1.png",
  "/logo.png",
  "/test1.png",
  "/logo.png",
  "/test1.png",
  "/logo.png",
  "/test1.png",
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero */}
      <Hero />

      {/* Marquee */}
      <div className="mt-8 overflow-hidden rounded-lg bg-brand-50 py-4">
        <div className="flex animate-pulse items-center justify-center gap-8">
          <span className="font-semibold text-muted-foreground">ACME Corp</span>
          <span className="font-semibold text-muted-foreground">Globex</span>
          <span className="font-semibold text-muted-foreground">FinServe</span>
          <span className="font-semibold text-muted-foreground">TechVault</span>
          <span className="font-semibold text-muted-foreground">NovaBridge</span>
        </div>
      </div>

      {/* Features */}
      <section className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {features.map((f) => (
          <FeatureCard key={f.title} title={f.title} description={f.description} />
        ))}
      </section>

      {/* How it works */}
      <section id="how" className="mt-16">
        <h2 className="text-2xl font-semibold">
          How OwnGCC works — in plain terms
        </h2>
        <p className="mt-3 max-w-3xl text-muted-foreground">
          OwnGCC connects ambitious students to enterprise hiring through
          skills-first profiles, guided onboarding, and verified employer
          shortlists. Students build a profile with projects, skills, and role
          preferences; our enterprise partners shortlist and interview the best
          fits.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {howItWorks.map((item) => (
            <Card
              key={item.title}
              className="transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <CardContent className="p-6">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="mt-16">
        <h2 className="text-center text-2xl font-semibold">Testimonials</h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Real feedback from students who found roles through OwnGCC.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <TestimonialCard
              key={t.name}
              name={t.name}
              role={t.role}
              quote={t.quote}
              imageSrc="/test1.png"
              rating={t.rating}
            />
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="mt-16 pb-12">
        <div className="text-center">
          <h3 className="text-lg font-semibold">Partners &amp; Team</h3>
          <h2 className="mt-3 text-2xl font-bold">
            Collaborative Excellence: Building Bridges, Driving Success
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We partner with industry leaders to open opportunities and create
            pathways for students. Our curated partners trust OwnGCC&apos;s
            skills-first profiles for reliable hiring.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
            {partners.map((src, i) => (
              <Card
                key={i}
                className="transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <CardContent className="flex items-center justify-center p-6">
                  <Image
                    src={src}
                    alt={`Partner ${i + 1}`}
                    width={120}
                    height={48}
                    className="max-h-12 w-auto object-contain"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
