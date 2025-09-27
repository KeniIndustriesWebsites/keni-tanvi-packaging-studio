import Layout from "@/components/Layout";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "@/lib/products";
import { useState, useMemo } from "react";

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const cats = ["all", ...new Set(products.map(p => p.category))];
    return cats.sort();
  }, []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return products;
    return products.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <Layout>
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="py-24 md:py-20 bg-primary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
              Our Products
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Quality packaging solutions at competitive prices
            </p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">
                Packaging Products
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Browse our extensive range of packaging solutions
              </p>
              
              {/* Category Filter */}
              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category)}
                    className="capitalize"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <Card 
                  key={product.id} 
                  className="flex flex-col bg-card border-0 shadow-md hover:shadow-lg transition-transform duration-200"
                >
                  <CardContent className="p-6 flex-grow">
                    <div className="aspect-video bg-muted/20 rounded-lg mb-6 flex items-center justify-center">
                      {product.image ? (
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        <p className="text-muted-foreground text-sm">Product Image</p>
                      )}
                    </div>
                    <div>
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <h3 className="text-xl font-heading font-semibold text-primary">
                          {product.name}
                        </h3>
                        <span className="text-sm font-medium bg-primary/10 text-primary px-2 py-1 rounded capitalize">
                          {product.category}
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-primary mb-4">
                        {product.price}
                      </p>
                      <p className="text-muted-foreground mb-4">
                        {product.description}
                      </p>
                      <ul className="space-y-2">
                        {product.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-sm text-foreground/80">
                            <ArrowRight className="w-4 h-4 mr-2 text-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <Button 
                      className="w-full bg-primary hover:bg-primary/90"
                      asChild
                    >
                      <Link to="/contact">Get Quote</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 md:py-20 bg-primary">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
              Need Custom Quantities?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Contact us for bulk orders and special pricing
            </p>
            <Button 
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
              asChild
            >
              <Link to="/contact">Request Bulk Quote</Link>
            </Button>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Products;