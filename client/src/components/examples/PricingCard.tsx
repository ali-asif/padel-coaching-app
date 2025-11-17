import PricingCard from "../PricingCard";

export default function PricingCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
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
  );
}
