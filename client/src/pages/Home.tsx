import HeroSection from "@/components/HeroSection";
import FeatureCard from "@/components/FeatureCard";
import PricingCard from "@/components/PricingCard";
import { Brain, Video, BarChart3, Target, Users, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4 lg:text-5xl">
              Everything You Need to Excel
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Professional coaching tools and AI-powered insights to take your padel game to the next level
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={Brain}
              title="AI Technique Analyzer"
              description="Upload your game footage and receive instant AI-powered analysis of your technique, posture, and form with actionable insights."
            />
            <FeatureCard
              icon={Video}
              title="Live Coaching Sessions"
              description="Connect with certified padel coaches for personalized one-on-one training sessions via video call at your convenience."
            />
            <FeatureCard
              icon={BarChart3}
              title="Performance Analytics"
              description="Track your progress with detailed statistics, skill level assessments, and personalized training recommendations."
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4 lg:text-5xl">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg">
              Get started in minutes and see results in weeks
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: 1, icon: Users, title: "Create Account", desc: "Sign up and set your skill level" },
              { step: 2, icon: Target, title: "Set Goals", desc: "Define what you want to improve" },
              { step: 3, icon: Video, title: "Start Training", desc: "Book sessions or upload footage" },
              { step: 4, icon: Zap, title: "Track Progress", desc: "Monitor your improvement over time" },
            ].map(({ step, icon: Icon, title, desc }) => (
              <Card key={step} className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary font-bold text-xl mb-4">
                  {step}
                </div>
                <Icon className="h-8 w-8 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4 lg:text-5xl">
              Choose Your Plan
            </h2>
            <p className="text-muted-foreground text-lg">
              Select the perfect plan for your training goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <PricingCard
              name="Starter"
              price={29}
              period="month"
              description="Perfect for beginners"
              features={[
                "2 coaching sessions per month",
                "Basic AI technique analysis",
                "Access to drill library",
                "Progress tracking",
                "Email support"
              ]}
            />
            <PricingCard
              name="Pro"
              price={79}
              period="month"
              description="For serious players"
              features={[
                "8 coaching sessions per month",
                "Advanced AI analysis with video review",
                "Personalized training plans",
                "Priority booking",
                "Performance analytics dashboard",
                "24/7 chat support"
              ]}
              popular
            />
            <PricingCard
              name="Elite"
              price={149}
              period="month"
              description="Maximum results"
              features={[
                "Unlimited coaching sessions",
                "Premium AI analysis & insights",
                "Custom training programs",
                "Competition preparation",
                "Dedicated coach assignment",
                "Priority support & scheduling"
              ]}
            />
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl font-bold mb-6 lg:text-5xl">
            Ready to Transform Your Game?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join hundreds of players who are already improving their padel skills with PadelPro
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8" data-testid="button-cta-start">
            Start Your Free Trial
          </Button>
        </div>
      </section>
    </div>
  );
}
