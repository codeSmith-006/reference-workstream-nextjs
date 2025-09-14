import { useState } from 'react';
import { Play, Pause } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function InteractiveDemo() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            See WorkStream in Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Watch how teams transform their productivity with our intuitive project management platform
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Video Container */}
          <div className="relative bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl overflow-hidden shadow-2xl">
            <div className="aspect-video relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1709715357520-5e1047a2b691?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc1NzY4OTAxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="WorkStream Demo Video"
                className="w-full h-full object-cover"
              />
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <Button
                  size="lg"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-16 h-16 rounded-full bg-card/90 hover:bg-card text-primary hover:text-primary/80 shadow-lg border border-border"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6 ml-1" />
                  )}
                </Button>
              </div>
            </div>

            {/* Demo Stats */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="bg-card/95 backdrop-blur-sm rounded-lg p-4 border border-border/50">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-foreground">Live Demo</span>
                    </div>
                    <div className="text-muted-foreground">3:45 minutes</div>
                  </div>
                  <div className="text-muted-foreground">4.9★ rated by users</div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              {
                title: 'Real-time Collaboration',
                description: 'Watch team members collaborate in real-time across projects'
              },
              {
                title: 'Smart Automation',
                description: 'See how AI-powered features streamline your workflow'
              },
              {
                title: 'Intuitive Interface',
                description: 'Experience our clean, modern design in action'
              }
            ].map((item, index) => (
              <div key={index} className="text-center p-6 bg-muted/30 rounded-lg">
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8">
              Try It Yourself - Free Trial
            </Button>
            <p className="text-sm text-muted-foreground mt-3">
              No credit card required • Set up in under 2 minutes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}