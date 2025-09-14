import { Check, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

const pricingPlans = [
  {
    name: 'Free',
    price: 0,
    period: 'forever',
    description: 'Perfect for small teams getting started',
    features: [
      'Up to 5 team members',
      'Basic task management',
      '10 projects',
      'Basic reporting',
      'Email support',
      '1GB storage'
    ],
    buttonText: 'Get Started',
    buttonVariant: 'outline' as const
  },
  {
    name: 'Pro',
    price: 12,
    period: 'per user/month',
    description: 'Everything you need for growing teams',
    features: [
      'Unlimited team members',
      'Advanced task management',
      'Unlimited projects',
      'Advanced reporting & analytics',
      'Priority support',
      '100GB storage',
      'Time tracking',
      'Custom workflows',
      'API access',
      'Advanced integrations'
    ],
    buttonText: 'Start Free Trial',
    buttonVariant: 'default' as const,
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'pricing',
    description: 'Advanced features for large organizations',
    features: [
      'Everything in Pro',
      'SSO & advanced security',
      'Custom integrations',
      'Dedicated account manager',
      '24/7 phone support',
      'Unlimited storage',
      'Advanced permissions',
      'Custom branding',
      'SLA guarantee',
      'On-premise deployment'
    ],
    buttonText: 'Contact Sales',
    buttonVariant: 'outline' as const
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-muted/30 dark:bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your team's needs. Start free and scale as you grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative border-2 ${
                plan.popular 
                  ? 'border-primary shadow-lg scale-105' 
                  : 'border-border hover:border-primary/30'
              } transition-all duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-accent text-accent-foreground px-4 py-1">
                    <Star className="w-3 h-3 mr-1" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </CardTitle>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-foreground">
                    {typeof plan.price === 'number' ? `$${plan.price}` : plan.price}
                  </span>
                  {typeof plan.price === 'number' && (
                    <span className="text-muted-foreground ml-1">/{plan.period}</span>
                  )}
                  {typeof plan.price === 'string' && (
                    <span className="text-muted-foreground ml-1">{plan.period}</span>
                  )}
                </div>
                <p className="text-muted-foreground text-sm">
                  {plan.description}
                </p>
              </CardHeader>
              
              <CardContent className="pt-0">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant={plan.buttonVariant}
                  className={`w-full ${
                    plan.popular 
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground' 
                      : plan.buttonVariant === 'outline' 
                        ? 'border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground' 
                        : ''
                  }`}
                  size="lg"
                >
                  {plan.buttonText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ or Additional Info */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            All plans include a 14-day free trial. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <span className="text-sm text-muted-foreground">Questions about pricing?</span>
            <Button variant="link" className="text-primary p-0 h-auto">
              View Full Pricing Details
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}