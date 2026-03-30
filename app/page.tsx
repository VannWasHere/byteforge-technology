import {
  FaArrowRight,
  FaChartLine,
  FaCloud,
  FaCode,
  FaGlobeAsia,
  FaQuoteLeft,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SiteHeader } from "@/components/site-header";
import companyContent from "@/data/company-content.json";

const serviceIcons = {
  chart: FaChartLine,
  cloud: FaCloud,
  code: FaCode,
  shield: FaShieldAlt,
};

export default function Home() {
  const { company, navigation, hero, stats, services, projects, testimonials, team, clients, contactCta } =
    companyContent;
  const marqueeClients = [...clients, ...clients];
  const marqueeTestimonials = [...testimonials, ...testimonials];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader companyName={company.name} navigation={navigation} />

      <section className="relative w-full overflow-hidden bg-linear-to-br from-lime-100 via-white to-lime-50 py-10 md:py-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime-300/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-lime-200/40 blur-3xl" />

          <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="space-y-6">
              <Badge variant="secondary" className="text-[11px] font-semibold tracking-wide">
                {hero.badge}
              </Badge>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
                {hero.headline}
              </h1>
              <p className="max-w-3xl text-base leading-7 text-muted-foreground md:text-xl md:leading-8">
                {hero.subheadline}
              </p>
              <p className="max-w-3xl text-sm leading-7 text-foreground/80 md:text-base">{hero.detail}</p>

              <div className="grid gap-2 md:grid-cols-3">
                {hero.highlights.map((highlight) => (
                  <div key={highlight} className="rounded-xl border border-lime-200 bg-white/80 p-4">
                    <p className="text-sm leading-6 text-foreground/80">{highlight}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg">
                  {contactCta.primaryActionText}
                  <FaArrowRight className="ml-2 h-3.5 w-3.5" />
                </Button>
                <Button variant="secondary" size="lg">
                  {contactCta.secondaryActionText}
                </Button>
              </div>
            </div>

            <div className="grid gap-4">
              <Card className="bg-white/85 shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl">{company.tagline}</CardTitle>
                  <CardDescription className="leading-7">{company.description}</CardDescription>
                </CardHeader>
              </Card>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <Card className="bg-white/75">
                  <CardContent className="flex items-start gap-3 p-4">
                    <FaUsers className="mt-0.5 h-4 w-4 text-lime-700" />
                    <p className="text-sm leading-6 text-foreground/80">
                      Team of specialists in product, cloud, cybersecurity, and data.
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-white/75">
                  <CardContent className="flex items-start gap-3 p-4">
                    <FaGlobeAsia className="mt-0.5 h-4 w-4 text-lime-700" />
                    <p className="text-sm leading-6 text-foreground/80">
                      Delivery model built for enterprise alignment, compliance, and regional scale.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
      </section>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-14 md:gap-20 md:pb-20">

        <section className="space-y-4">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-lime-700">Trusted By</p>
              <h2 className="text-3xl font-bold tracking-tight">Companies we have supported</h2>
            </div>
          </div>
          <div className="marquee-mask rounded-2xl border border-border bg-white/75 py-4">
            <div className="marquee-track">
              {marqueeClients.map((client, index) => (
                <div
                  key={`${client.name}-${index}`}
                  className="mx-2 flex min-w-[230px] items-center gap-3 rounded-xl border border-lime-200 bg-lime-50/70 px-4 py-3"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-lime-700 text-sm font-bold text-lime-50">
                    {client.logoMark}
                  </div>
                  <p className="text-sm font-semibold tracking-wide text-foreground/90">{client.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-lime-300/70 bg-lime-50/40">
              <CardHeader className="pb-3">
                <CardDescription className="text-xs uppercase tracking-wide">{stat.label}</CardDescription>
                <CardTitle className="text-2xl md:text-3xl">{stat.value}</CardTitle>
              </CardHeader>
            </Card>
          ))}
        </section>

        <section id="services" className="space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-lime-700">Core Services</p>
            <h2 className="text-3xl font-bold tracking-tight">Enterprise-ready engineering capabilities</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {services.map((service) => {
              const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? FaCode;
              return (
                <Card key={service.title}>
                  <CardHeader className="space-y-3">
                    <div className="grid h-10 w-10 place-items-center rounded-lg bg-lime-100 text-lime-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription className="text-sm leading-6">{service.description}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </section>

        <section id="projects" className="space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-lime-700">Featured Work</p>
            <h2 className="text-3xl font-bold tracking-tight">Recent transformation projects</h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.name} className="flex flex-col">
                <CardHeader>
                  <Badge variant="outline" className="w-fit text-[11px]">
                    {project.industry}
                  </Badge>
                  <CardTitle className="pt-3 text-xl">{project.name}</CardTitle>
                  <CardDescription className="leading-6">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto space-y-4">
                  <p className="rounded-lg bg-lime-50 p-3 text-sm font-medium text-lime-900">{project.impact}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="team" className="space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-lime-700">Leadership Team</p>
            <h2 className="text-3xl font-bold tracking-tight">Meet the people behind Byteforge</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <Card key={member.name} className="border-lime-200/80">
                <CardHeader>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <CardDescription className="font-medium text-lime-800">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-wider text-lime-700">Client Voices</p>
            <h2 className="text-3xl font-bold tracking-tight">Testimonials from leadership teams</h2>
          </div>
          <div className="marquee-mask rounded-2xl border border-lime-200 bg-lime-50/30 py-4">
            <div className="marquee-track marquee-reverse">
              {marqueeTestimonials.map((item, index) => (
                <Card key={`${item.name}-${index}`} className="mx-2 min-w-[360px] max-w-[360px] bg-white">
                  <CardHeader>
                    <FaQuoteLeft className="h-5 w-5 text-lime-700" />
                    <CardDescription className="pt-1 text-base leading-7 text-foreground">
                      &ldquo;{item.quote}&rdquo;
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.role}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-border bg-lime-50/40">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <p className="text-2xl font-bold">{contactCta.title}</p>
            <p className="text-muted-foreground">{contactCta.description}</p>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold">{company.name}</p>
            <p className="text-muted-foreground">{company.location}</p>
            <a className="text-lime-800 underline-offset-2 hover:underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
