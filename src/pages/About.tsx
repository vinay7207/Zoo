import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TreePine, Heart, Users, Award } from "lucide-react";

const About = () => {
  const zones = [
    { name: "Safari Zone", description: "Experience African wildlife up close", color: "bg-amber-500" },
    { name: "Bird Sanctuary", description: "Hundreds of exotic bird species", color: "bg-sky-500" },
    { name: "Reptile House", description: "Fascinating cold-blooded creatures", color: "bg-green-500" },
    { name: "Aquatic Life", description: "Underwater wonders from around the world", color: "bg-blue-500" },
    { name: "Primate Palace", description: "Our closest animal relatives", color: "bg-orange-500" },
    { name: "Arctic Zone", description: "Polar bears and arctic wildlife", color: "bg-cyan-400" },
  ];

  const values = [
    {
      icon: <TreePine className="w-8 h-8" />,
      title: "Conservation",
      description: "Protecting endangered species and their natural habitats through active breeding programs.",
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Animal Welfare",
      description: "Ensuring the highest standards of care and enrichment for all our animals.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Education",
      description: "Inspiring the next generation to care about wildlife and environmental conservation.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Innovation",
      description: "Using cutting-edge AI technology to enhance visitor experience and animal care.",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground mb-6">
            About WildSense AI
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Where cutting-edge technology meets conservation. We're pioneering the future of 
            zoological parks through AI-enhanced wildlife experiences.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-16 shadow-nature-lg">
          <CardHeader>
            <CardTitle className="text-3xl">Our Mission</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-lg max-w-none">
            <p className="text-muted-foreground text-lg leading-relaxed">
              WildSense AI Zoological Park was established in 2020 with a vision to revolutionize 
              how people connect with wildlife. By combining world-class animal care with artificial 
              intelligence, we create immersive educational experiences that inspire conservation action. 
              Our 100-acre park is home to over 1,500 animals representing 250 species from around the globe.
            </p>
          </CardContent>
        </Card>

        {/* Park Zones */}
        <div className="mb-16">
          <h2 className="font-heading text-4xl font-bold text-foreground mb-8 text-center">
            Explore Our Zones
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {zones.map((zone, index) => (
              <Card key={index} className="hover:shadow-nature-lg transition-smooth cursor-pointer group">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-full ${zone.color} mb-3 group-hover:scale-110 transition-smooth`} />
                  <CardTitle className="text-2xl">{zone.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {zone.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <h2 className="font-heading text-4xl font-bold text-foreground mb-8 text-center">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-nature-lg transition-smooth">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full gradient-forest flex items-center justify-center text-primary-foreground mx-auto mb-4">
                    {value.icon}
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
