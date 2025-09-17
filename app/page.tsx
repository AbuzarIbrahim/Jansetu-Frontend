'use client';

import { motion } from 'framer-motion';
import { Train, Users, BarChart3, Shield } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const features = [
  {
    icon: Train,
    title: 'Fleet Management',
    description: 'Real-time monitoring and control of metro train operations'
  },
  {
    icon: BarChart3,
    title: 'AI-Powered Insights',
    description: 'Advanced analytics for optimal train scheduling and maintenance'
  },
  {
    icon: Users,
    title: 'Supervisor Dashboard',
    description: 'Comprehensive oversight tools for operations management'
  },
  {
    icon: Shield,
    title: 'Safety & Compliance',
    description: 'Automated safety checks and regulatory compliance monitoring'
  }
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
        <div className="container mx-auto flex h-14 items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <Train className="h-6 w-6 text-blue-600" />
            <span className="font-bold text-lg">Kochi Metro</span>
          </div>
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Button asChild variant="outline" size="sm">
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                Metro Train
                <br />
                <span className="text-blue-600">Induction Planning</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Advanced AI-powered dashboard for Kochi Metro supervisors to optimize 
                train operations, scheduling, and maintenance planning with real-time insights.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-base px-8">
                <Link href="/login">
                  Supervisor Login
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-base px-8">
                <Link href="/demo">
                  View Demo
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Intelligent Operations Management
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Streamline your metro operations with cutting-edge technology and 
              data-driven decision making.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 border-0 bg-card/60 backdrop-blur">
                    <CardContent className="p-6 text-center space-y-4">
                      <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-950/30 rounded-xl flex items-center justify-center">
                        <Icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Transform Your Operations?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join the future of metro operations management with our 
                AI-powered supervision platform.
              </p>
            </div>

            <Button asChild size="lg" className="text-base px-8">
              <Link href="/login">
                Access Dashboard
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <Train className="h-5 w-5 text-blue-600" />
              <span className="font-semibold">Kochi Metro Induction Planning</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Kochi Metro. Advanced Operations Management System.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}