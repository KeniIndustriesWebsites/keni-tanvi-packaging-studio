import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Package, Boxes, Wrench, Star, ArrowRight, CheckCircle } from "lucide-react";
import servicesImage from "@/assets/services-grid.jpg";

const Home = () => {
  const services = [
    {
      icon: Package,
      title: "Custom Packaging",
      description: "Tailored packaging solutions designed to meet your specific product requirements and brand identity."
    },
    {
      icon: Boxes,
      title: "Industrial Packaging",
      description: "Heavy-duty packaging for industrial products with superior protection and durability."
    },
    {
      icon: Wrench,
      title: "Design & Engineering",
      description: "Expert design and engineering services to optimize your packaging for cost and performance."
    }
  ];

  const benefits = [
    "Cost-effective solutions",
    "Sustainable materials",
    "Quick turnaround times",
    "24/7 customer support",
    "Quality guarantees",
    "Custom branding options"
  ];

  return (
    <Layout>
      <div className="min-h-screen">
      <Hero />
      
      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive packaging solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="card-gradient border-0 shadow-elegant hover:shadow-premium transition-all duration-300 animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center mb-6">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-4 text-primary">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
                Why Choose Tanvi Enterprises?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                With over 15 years of experience in the packaging industry, we deliver 
                solutions that exceed expectations and protect what matters most to your business.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

              <Button className="bg-gradient-accent text-white hover:opacity-90 transition-opacity">
                Learn More About Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="animate-scale-in">
              <img
                src={servicesImage}
                alt="Packaging services overview"
                className="w-full h-auto rounded-2xl shadow-premium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Happy Clients" },
              { number: "15+", label: "Years Experience" },
              { number: "10k+", label: "Projects Delivered" },
              { number: "99%", label: "Satisfaction Rate" }
            ].map((stat, index) => (
              <div key={index} className="animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="text-3xl md:text-4xl font-bold mb-2 text-accent-light">
                  {stat.number}
                </div>
                <div className="text-white/80 text-sm md:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <Star className="w-12 h-12 text-accent-light mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Ready to Transform Your Packaging?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Let's discuss your packaging needs and create the perfect solution for your business.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                className="bg-accent hover:bg-accent-light text-white font-semibold px-8 py-4 h-auto"
              >
                Get Free Quote
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 h-auto"
              >
                View Portfolio
              </Button>
            </div>
          </div>
        </div>
      </section>
      </div>
    </Layout>
  );
};

export default Home;