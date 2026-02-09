import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

export function Hero() {
  return (
    <section className="rounded-2xl overflow-hidden bg-gradient-to-r from-brand-50/60 to-background p-8 shadow-sm border">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            OwnGCC —{" "}
            <span className="text-primary">Graduates. Verified. Hired.</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
            Enterprise hiring that treats students like potential, not
            credentials. Showcase projects, skills, and real experience — and
            get matched to roles that value your work.
          </p>
          <div className="mt-6 flex gap-3">
            <Button size="lg" asChild>
              <a href="#how">Get Started</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="#how">Learn how it works</a>
            </Button>
          </div>
          <Card className="mt-8 max-w-xs">
            <CardContent className="p-4">
              <div className="text-xs text-muted-foreground">
                Average shortlist time
              </div>
              <div className="mt-2 font-semibold">
                2 weeks from application
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="w-full lg:w-1/2">
          <Card className="bg-gradient-to-b from-brand-50 to-background border-brand-100">
            <CardContent className="p-6">
              <div className="text-sm font-semibold text-muted-foreground">
                Why OwnGCC?
              </div>
              <p className="mt-3 text-foreground">
                We combine skills-first profiles with enterprise-grade processes
                to create fair, fast hiring for students. Beautiful profiles.
                Better matches.
              </p>
              <Card className="mt-4">
                <CardContent className="flex items-start gap-3 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-primary font-bold">
                    <Star className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium">Skills-first matching</div>
                    <div className="text-sm text-muted-foreground">
                      Recruiters hire based on what you can do, not just your
                      degree.
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
