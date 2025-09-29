import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Mail, 
  MapPin, 
  Phone, 
  Clock,
  Send,
  MessageSquare,
  ArrowRight 
} from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      content: "rakesh@tanvienterprises.org",
      description: "Send us your inquiries anytime"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      content: "Delhi, India",
      description: "Our headquarters and main office"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+91 7404582914",
      description: "Speak directly with our team"
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: "Mon - Sat: 9AM - 6PM",
      description: "We're here when you need us"
    }
  ];

  const serviceAreas = [
    "Custom Packaging Design",
    "Industrial Packaging Solutions",
    "Premium Product Packaging",
    "Design & Engineering Services",
    "Quality Assurance & Testing",
    "Logistics & Delivery Support"
  ];

  return (
    <Layout>
      <div className="min-h-screen py-12">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
                Contact Us
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
                Ready to transform your packaging? Let's discuss your project and create the perfect solution together.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                Get In Touch
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Multiple ways to reach us for your packaging needs and inquiries
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, index) => (
                <Card key={index} className="card-gradient border-0 shadow-elegant hover:shadow-premium transition-all duration-300 animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-accent rounded-lg flex items-center justify-center mx-auto mb-6">
                      <info.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold mb-3 text-primary">
                      {info.title}
                    </h3>
                    <div className="text-lg font-medium text-accent mb-2">
                      {info.title === "Call Us" ? (
                        <a href="tel:+917404582914" className="hover:text-accent-light transition-colors">
                          {info.content}
                        </a>
                      ) : info.title === "Email Us" ? (
                        <a href={`mailto:${info.content}`} className="hover:text-accent-light transition-colors">
                          {info.content}
                        </a>
                      ) : (
                        info.content
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm">
                      {info.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Main Contact Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form Alternative */}
              <div className="animate-fade-in">
                <Card className="card-gradient border-0 shadow-premium h-full">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-8">
                      <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center mr-4">
                        <MessageSquare className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-primary">
                        Start Your Project
                      </h3>
                    </div>
                    
                    <div className="space-y-6">
                      <p className="text-lg text-muted-foreground leading-relaxed">
                        Ready to discuss your packaging requirements? Reach out to us at{" "}
                        <a 
                          href="mailto:rakesh@tanvienterprises.org" 
                          className="text-accent hover:text-accent-light font-semibold"
                        >
                          rakesh@tanvienterprises.org
                        </a>{" "}
                        with your project details and we'll get back to you with a personalized solution.
                      </p>
                      
                      <div className="bg-background/50 rounded-lg p-6">
                        <h4 className="font-semibold text-primary mb-3">Include in your email:</h4>
                        <ul className="space-y-2 text-muted-foreground">
                          <li>• Product specifications and requirements</li>
                          <li>• Quantity and timeline expectations</li>
                          <li>• Budget range and quality preferences</li>
                          <li>• Any specific design or branding needs</li>
                        </ul>
                      </div>

                      <Button className="w-full bg-gradient-accent text-white hover:opacity-90 h-12">
                        <Mail className="w-5 h-5 mr-2" />
                        Send Email
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Services & Location */}
              <div className="space-y-8 animate-fade-in">
                <Card className="card-gradient border-0 shadow-elegant">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-6">
                      <div className="w-10 h-10 bg-gradient-accent rounded-lg flex items-center justify-center mr-3">
                        <Send className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-heading font-semibold text-primary">
                        Our Services
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {serviceAreas.map((service, index) => (
                        <div key={index} className="flex items-center space-x-2 text-sm">
                          <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                          <span className="text-muted-foreground">{service}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="card-gradient border-0 shadow-elegant">
                  <CardContent className="p-8">
                    <div className="flex items-center mb-6">
                      <div className="w-10 h-10 bg-gradient-accent rounded-lg flex items-center justify-center mr-3">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-heading font-semibold text-primary">
                        Location & Coverage
                      </h3>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <div className="font-semibold text-accent mb-1">Headquarters</div>
                        <div className="text-muted-foreground">Delhi, India</div>
                      </div>
                      <div>
                        <div className="font-semibold text-accent mb-1">Service Area</div>
                        <div className="text-muted-foreground">Pan-India delivery and support</div>
                      </div>
                      <div>
                        <div className="font-semibold text-accent mb-1">Specialization</div>
                        <div className="text-muted-foreground">All industries and business sizes</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                Quick Answers
              </h2>
              <p className="text-lg text-muted-foreground">
                Common questions about our packaging services
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  question: "What's your typical project timeline?",
                  answer: "Most custom packaging projects are completed within 2-4 weeks, depending on complexity and quantity."
                },
                {
                  question: "Do you offer design services?",
                  answer: "Yes, we provide complete design and engineering services from concept to production-ready specifications."
                },
                {
                  question: "What industries do you serve?",
                  answer: "We work with clients across all industries including manufacturing, retail, e-commerce, and industrial sectors."
                },
                {
                  question: "Can you handle large orders?",
                  answer: "Absolutely! We have the capacity and experience to handle orders of any size, from prototypes to large-scale production."
                }
              ].map((faq, index) => (
                <Card key={index} className="card-gradient border-0 shadow-elegant animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-primary mb-3">
                      {faq.question}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary-light">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                Let's Create Something Amazing
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Every great project starts with a conversation. Tell us about your packaging needs and let's build the perfect solution together.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  size="lg" 
                  className="bg-accent hover:bg-accent-light text-white font-semibold px-8 py-4 h-auto"
                  onClick={() => window.location.href = 'mailto:rakesh@tanvienterprises.org'}
                >
                  Email Us Now
                  <Mail className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white/30 text-black hover:bg-white/10 font-semibold px-8 py-4 h-auto"
                >
                  View Our Work
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contact;