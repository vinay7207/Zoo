import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Dog, Bird, Fish, Bug } from "lucide-react";

const Animals = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Animals", icon: <Dog className="w-5 h-5" /> },
    { id: "mammals", name: "Mammals", icon: <Dog className="w-5 h-5" /> },
    { id: "birds", name: "Birds", icon: <Bird className="w-5 h-5" /> },
    { id: "reptiles", name: "Reptiles", icon: <Bug className="w-5 h-5" /> },
    { id: "aquatic", name: "Aquatic Life", icon: <Fish className="w-5 h-5" /> },
  ];

  const animals = [
    {
      name: "African Lion",
      category: "mammals",
      habitat: "Safari Zone",
      diet: "Carnivore",
      status: "Vulnerable",
      funFact: "A lion's roar can be heard up to 5 miles away!",
    },
    {
      name: "Bengal Tiger",
      category: "mammals",
      habitat: "Safari Zone",
      diet: "Carnivore",
      status: "Endangered",
      funFact: "Each tiger's stripes are unique, like human fingerprints.",
    },
    {
      name: "African Elephant",
      category: "mammals",
      habitat: "Safari Zone",
      diet: "Herbivore",
      status: "Vulnerable",
      funFact: "Elephants can recognize themselves in a mirror!",
    },
    {
      name: "Giant Panda",
      category: "mammals",
      habitat: "Asian Forest",
      diet: "Herbivore",
      status: "Vulnerable",
      funFact: "Pandas spend 12-16 hours a day eating bamboo.",
    },
    {
      name: "Scarlet Macaw",
      category: "birds",
      habitat: "Bird Sanctuary",
      diet: "Omnivore",
      status: "Least Concern",
      funFact: "Macaws mate for life and can live up to 50 years!",
    },
    {
      name: "Emperor Penguin",
      category: "birds",
      habitat: "Arctic Zone",
      diet: "Carnivore",
      status: "Near Threatened",
      funFact: "Males incubate eggs for 2 months without eating.",
    },
    {
      name: "Green Sea Turtle",
      category: "reptiles",
      habitat: "Aquatic Life",
      diet: "Herbivore",
      status: "Endangered",
      funFact: "They can hold their breath for hours underwater!",
    },
    {
      name: "Saltwater Crocodile",
      category: "reptiles",
      habitat: "Reptile House",
      diet: "Carnivore",
      status: "Least Concern",
      funFact: "Strongest bite force of any animal on Earth.",
    },
    {
      name: "Great White Shark",
      category: "aquatic",
      habitat: "Aquatic Life",
      diet: "Carnivore",
      status: "Vulnerable",
      funFact: "Can detect a drop of blood in 25 gallons of water!",
    },
    {
      name: "Clownfish",
      category: "aquatic",
      habitat: "Aquatic Life",
      diet: "Omnivore",
      status: "Least Concern",
      funFact: "All clownfish are born male and can change to female.",
    },
  ];

  const filteredAnimals = animals.filter((animal) => {
    const matchesCategory = activeCategory === "all" || animal.category === activeCategory;
    const matchesSearch = animal.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Endangered":
        return "text-red-600 bg-red-50";
      case "Vulnerable":
        return "text-orange-600 bg-orange-50";
      case "Near Threatened":
        return "text-yellow-600 bg-yellow-50";
      default:
        return "text-green-600 bg-green-50";
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground mb-6">
            Animal Encyclopedia
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our diverse collection of wildlife from around the world
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Search for animals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeCategory === category.id ? "default" : "outline"}
              onClick={() => setActiveCategory(category.id)}
              className="gap-2"
            >
              {category.icon}
              {category.name}
            </Button>
          ))}
        </div>

        {/* Animals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAnimals.map((animal, index) => (
            <Card key={index} className="hover:shadow-nature-lg transition-smooth">
              <CardHeader>
                <CardTitle className="text-2xl">{animal.name}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <span className="text-primary font-medium">{animal.habitat}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-muted rounded-full text-sm font-medium">
                    {animal.diet}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(animal.status)}`}>
                    {animal.status}
                  </span>
                </div>
                <div className="pt-3 border-t border-border">
                  <p className="text-sm text-muted-foreground font-medium mb-1">Did You Know?</p>
                  <p className="text-sm text-foreground">{animal.funFact}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredAnimals.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-muted-foreground">No animals found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Animals;
