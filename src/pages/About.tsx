import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Users, 
  Target, 
  Award, 
  Globe,
  CheckCircle,
  ArrowRight 
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Precision",
      description: "Every packaging solution is crafted with meticulous attention to detail and precision engineering."
    },
    {
      icon: Users,
      title: "Partnership",
      description: "We build lasting relationships with our clients, understanding their unique needs and challenges."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to delivering the highest quality packaging solutions that exceed industry standards."
    },
    {
      icon: Globe,
      title: "Sustainability",
      description: "Environmental responsibility guides our material choices and manufacturing processes."
    }
  ];

  const milestones = [
    { year: "2008", title: "Company Founded", desc: "Started with a vision to revolutionize packaging solutions" },
    { year: "2012", title: "ISO Certification", desc: "Achieved ISO 9001:2015 quality management certification" },
    { year: "2016", title: "Expansion", desc: "Expanded operations to serve pan-India markets" },
    { year: "2020", title: "Sustainable Initiative", desc: "Launched eco-friendly packaging solutions line" },
    { year: "2024", title: "Innovation Hub", desc: "Established R&D center for next-generation packaging" }
  ];

  const achievements = [
    "500+ satisfied clients across industries",
    "15+ years of packaging expertise",
    "ISO 9001:2015 certified processes",
    "99% on-time delivery record",
    "Zero-defect quality commitment",
    "Eco-friendly material options"
  ];

  return (
    <Layout>
      <div className="min-h-screen py-12">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
                About Tanvi Enterprises
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
                Pioneering packaging excellence since 2008, delivering innovative solutions that protect, enhance, and promote your products
              </p>
            </div>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
                  Our Story
                </h2>
                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    Founded in 2008 with a vision to transform the packaging industry, Tanvi Enterprises 
                    has grown from a small startup to a leading packaging solutions provider serving 
                    clients across diverse industries.
                  </p>
                  <p>
                    Our journey began with a simple belief: that exceptional packaging should not only 
                    protect products but also enhance brand value and create memorable customer experiences. 
                    This philosophy continues to drive our innovation and commitment to excellence.
                  </p>
                  <p>
                    Today, we proudly serve over 500 clients with our comprehensive range of packaging 
                    solutions, from custom designs to industrial-grade protection, all backed by our 
                    ISO-certified quality processes and unwavering dedication to customer satisfaction.
                  </p>
                </div>
                <Button className="mt-8 bg-gradient-accent text-white hover:opacity-90">
                  View Our Portfolio
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
              
              <div className="animate-scale-in">
                <Card className="card-gradient border-0 shadow-premium p-8">
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-accent mb-2">15+</div>
                      <div className="text-muted-foreground">Years of Excellence</div>
                    </div>
                    <div className="grid grid-cols-2 gap-6 text-center">
                      <div>
                        <div className="text-2xl font-bold text-primary">500+</div>
                        <div className="text-sm text-muted-foreground">Happy Clients</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary">10k+</div>
                        <div className="text-sm text-muted-foreground">Projects Delivered</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                Our Values
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                The principles that guide our work and define our commitment to excellence
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="card-gradient border-0 shadow-elegant hover:shadow-premium transition-all duration-300 animate-scale-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 bg-gradient-accent rounded-lg flex items-center justify-center mx-auto mb-6">
                      <value.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold mb-4 text-primary">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                Our Journey
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Key milestones that have shaped our growth and success
              </p>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-accent/20 hidden md:block"></div>
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} animate-fade-in`} style={{animationDelay: `${index * 0.15}s`}}>
                    <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                      <Card className="card-gradient border-0 shadow-elegant">
                        <CardContent className="p-6">
                          <div className="flex items-center mb-4">
                            <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center text-white font-bold mr-4">
                              {milestone.year.slice(-2)}
                            </div>
                            <div>
                              <div className="text-sm text-accent font-semibold">{milestone.year}</div>
                              <h3 className="text-lg font-heading font-semibold text-primary">
                                {milestone.title}
                              </h3>
                            </div>
                          </div>
                          <p className="text-muted-foreground">
                            {milestone.desc}
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                    
                    {/* Timeline dot */}
                    <div className="hidden md:block w-4 h-4 bg-accent rounded-full border-4 border-white shadow-md"></div>
                    
                    <div className="w-full md:w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="py-20 bg-primary text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                Our Achievements
              </h2>
              <p className="text-xl text-white/90 max-w-2xl mx-auto">
                Milestones that reflect our commitment to excellence and customer satisfaction
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center space-x-3 animate-fade-in" style={{animationDelay: `${index * 0.1}s`}}>
                  <CheckCircle className="w-6 h-6 text-accent-light flex-shrink-0" />
                  <span className="text-white/90">{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-6">
                Expert Team
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Our experienced professionals bring decades of combined expertise in packaging design, 
                engineering, and manufacturing to deliver exceptional solutions for your business.
              </p>
              <Button className="bg-gradient-accent text-white hover:opacity-90">
                Meet Our Team
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary-light">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                Partner With Us
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Join hundreds of satisfied clients who trust Tanvi Enterprises for their packaging needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  size="lg" 
                  className="bg-accent hover:bg-accent-light text-white font-semibold px-8 py-4 h-auto"
                >
                  Start Your Project
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 h-auto"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;