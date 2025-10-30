import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Star } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,theme(colors.primary/5),transparent_60%)]" />
      <div className="container mx-auto px-4 py-14 md:py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <Badge variant="secondary" className="pointer-events-auto">3,000,000+ Loads Booked</Badge>
              <span className="hidden text-muted-foreground md:inline">|</span>
              <span>1B lbs dispatched</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
              Trusted Truck Dispatch Services for Owner-Operators & Carriers – 24/7
              Load Management, Transparent Pricing & Compliance Assurance
            </h1>

            <p className="text-muted-foreground text-base md:text-lg">
              Reliable dispatch to maximize profit and minimize stress — you drive,
              we handle loads, paperwork, and support 24/7.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" className="px-6">Get a free setup</Button>
              <Button size="lg" variant="secondary" className="px-6">Contact us</Button>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                {[0,1,2,3,4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
                <span className="ml-1">Rated 4.6+ by 1000+ customers</span>
              </div>
            </div>

            <Card className="border-muted/60">
              <CardContent className="p-4 md:p-6">
                <ul className="space-y-3 text-sm md:text-base">
                  <li className="flex items-start gap-3">
                    <span className="h-2.5 w-2.5 translate-y-1 rounded-full bg-primary" />
                    <span>No forced dispatch and hidden payments</span>
                  </li>
                  <Separator className="my-1" />
                  <li className="flex items-start gap-3">
                    <span className="h-2.5 w-2.5 translate-y-1 rounded-full bg-primary" />
                    <span>Personal dispatcher with 24 / 7 support</span>
                  </li>
                  <Separator className="my-1" />
                  <li className="flex items-start gap-3">
                    <span className="h-2.5 w-2.5 translate-y-1 rounded-full bg-primary" />
                    <span>From 3% of commission</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl border">
              <img
                src="https://images.unsplash.com/photo-1529078155058-5d716f45d604?q=80&w=1920&auto=format&fit=crop"
                alt="Semi-truck on highway"
                className="h-full w-full object-cover"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero