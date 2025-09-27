import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Package, 
  Boxes, 
  Wrench, 
  Truck, 
  Shield, 
  Palette,
  CheckCircle,
  ArrowRight 
} from "lucide-react";

const Services = () => {
  const mainServices = [
    {
      icon: Package,
      title: "Custom Packaging Design",
      description: "Bespoke packaging solutions designed from scratch to match your brand identity and product requirements.",
      features: [
        "Brand-aligned design concepts",
        "Material selection consultation",
        "Prototype development",
        "Production-ready specifications",
        "Cost optimization analysis"
      ]
    },
    {
      icon: Boxes,
      title: "Industrial Packaging",
      description: "Heavy-duty packaging solutions for industrial products requiring maximum protection and durability.",
      features: [
        "Heavy machinery packaging",
        "Chemical-resistant materials",
        "Export-grade packaging",
        "Palletization services",
        "Custom crating solutions"
      ]
    },
    {
      icon: Palette,
      title: "Premium Product Packaging",
      description: "Luxury packaging solutions that enhance your product's perceived value and customer experience.",
      features: [
        "Premium material selection",
        "Custom printing & finishing",
        "Unboxing experience design",
        "Sustainable luxury options",
        "Brand storytelling integration"
      ]
    }
  ];

  const additionalServices = [
    {
      icon: Wrench,
      title: "Design & Engineering",
      description: "Expert structural design and engineering optimization for cost-effective packaging solutions."
    },
    {
      icon: Truck,
      title: "Logistics Support",
      description: "End-to-end logistics planning to ensure safe and efficient delivery of your packaged products."
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Rigorous testing and quality control processes to ensure packaging meets the highest standards."
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen py-12">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
                Our Services
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
                Comprehensive packaging solutions tailored to protect, enhance, and promote your products
              </p>
            </div>
          </div>
        </section>

        {/* Main Services */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                Core Services
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our specialized packaging services designed to meet diverse industry needs
              </p>
            </div>

            <div className="space-y-12">
              {mainServices.map((service, index) => (
                <Card key={index} className="card-gradient border-0 shadow-elegant hover:shadow-premium transition-all duration-300 animate-scale-in" style={{animationDelay: `${index * 0.2}s`}}>
                  <CardContent className="p-8 md:p-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                      <div>
                        <div className="flex items-center mb-6">
                          <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center mr-4">
                            <service.icon className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="text-2xl md:text-3xl font-heading font-bold text-primary">
                            {service.title}
                          </h3>
                        </div>
                        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                          {service.description}
                        </p>
                        <Button className="bg-gradient-accent text-white hover:opacity-90">
                          Learn More
                          <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-primary mb-4">Key Features:</h4>
                        <ul className="space-y-3">
                          {service.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="flex items-start space-x-3">
                              <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                              <span className="text-foreground">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                Additional Services
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Supporting services to ensure end-to-end packaging excellence
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {additionalServices.map((service, index) => (
                <Card key={index} className="card-gradient border-0 shadow-elegant hover:shadow-premium transition-all duration-300 animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-gradient-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-heading text-primary">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                Our Process
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A streamlined approach to deliver exceptional packaging solutions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Consultation", desc: "Understanding your needs and requirements" },
                { step: "02", title: "Design", desc: "Creating custom packaging solutions" },
                { step: "03", title: "Prototype", desc: "Testing and refining the design" },
                { step: "04", title: "Production", desc: "Manufacturing and quality delivery" }
              ].map((item, index) => (
                <div key={index} className="text-center animate-fade-in" style={{animationDelay: `${index * 0.15}s`}}>
                  <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-lg">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-primary mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary-light">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Let's discuss your packaging requirements and create a solution that perfectly fits your needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  size="lg" 
                  className="bg-accent hover:bg-accent-light text-white font-semibold px-8 py-4 h-auto"
                >
                  Request Quote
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

export default Services;