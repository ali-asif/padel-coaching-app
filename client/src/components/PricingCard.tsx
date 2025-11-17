import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

interface PricingCardProps {
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export default function PricingCard({ 
  name, 
  price, 
  period, 
  description, 
  features, 
  popular 
}: PricingCardProps) {
  return (
    <Card 
      className={`p-8 relative ${popular ? 'border-primary shadow-lg' : ''}`}
      data-testid={`card-pricing-${name.toLowerCase()}`}
    >
      {popular && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
          Most Popular
        </Badge>
      )}
      
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold mb-2">{name}</h3>
        <p className="text-muted-foreground text-sm mb-4">{description}</p>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-5xl font-bold" data-testid={`text-price-${name.toLowerCase()}`}>${price}</span>
          <span className="text-muted-foreground">/{period}</span>
        </div>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3">
            <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <span className="text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <Button 
        className="w-full" 
        variant={popular ? "default" : "outline"}
        data-testid={`button-select-${name.toLowerCase()}`}
      >
        Get Started
      </Button>
    </Card>
  );
}
