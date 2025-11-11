import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Camera, MessageSquare, MapPin, Clock, Ticket } from "lucide-react";
import heroImage from "@/assets/hero-zoo.jpg";

const Home = () => {
  const features = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Animal Identifier",
      description: "Upload a photo and let our AI identify any animal instantly with detailed information.",
      link: "/ai-features",
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "Wildlife Chat Assistant",
      description: "Ask questions about our animals, feeding times, and park information 24/7.",
      link: "/ai-features",
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "Smart Gallery",
      description: "Explore our AI-tagged photo collection of wildlife moments from across the park.",
      link: "/gallery",
    },
  ];

  const quickInfo = [
    { icon: <Clock className="w-5 h-5" />, label: "Hours", value: "9:00 AM - 6:00 PM" },
    { icon: <MapPin className="w-5 h-5" />, label: "Location", value: "123 Wildlife Avenue" },
    { icon: <Ticket className="w-5 h-5" />, label: "Adult Ticket", value: "$25" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="WildSense AI Zoological Park"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 gradient-hero" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Discover Wildlife Intelligently
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto animate-fade-in">
            Experience nature like never before with AI-powered insights at WildSense AI Zoological Park
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Link to="/visit">
              <Button variant="hero" size="lg">
                Book Your Visit
              </Button>
            </Link>
            <Link to="/ai-features">
              <Button variant="outline" size="lg" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-primary">
                Explore AI Features
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Info Bar */}
        <div className="absolute bottom-8 left-0 right-0 z-10">
          <div className="container mx-auto px-4">
            <Card className="bg-card/95 backdrop-blur-md shadow-nature-lg">
              <CardContent className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {quickInfo.map((info, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{info.label}</p>
                        <p className="font-semibold text-foreground">{info.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
              AI-Powered Wildlife Experience
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge technology meets nature to enhance your journey through the wild
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link key={index} to={feature.link}>
                <Card className="h-full hover:shadow-nature-lg transition-smooth cursor-pointer group">
                  <CardHeader>
                    <div className="w-16 h-16 rounded-full gradient-forest flex items-center justify-center text-primary-foreground mb-4 group-hover:scale-110 transition-smooth">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-2xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-forest">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Explore the Wild?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of visitors who have discovered the magic of wildlife with WildSense AI
          </p>
          <Link to="/visit">
            <Button variant="secondary" size="lg" className="shadow-nature-lg">
              Plan Your Visit Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
