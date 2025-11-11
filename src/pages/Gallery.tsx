import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera } from "lucide-react";

const Gallery = () => {
  const galleryItems = [
    { tag: "Lion", category: "Mammals", color: "bg-amber-500" },
    { tag: "Elephant", category: "Mammals", color: "bg-gray-500" },
    { tag: "Parrot", category: "Birds", color: "bg-green-500" },
    { tag: "Penguin", category: "Birds", color: "bg-blue-500" },
    { tag: "Crocodile", category: "Reptiles", color: "bg-emerald-600" },
    { tag: "Turtle", category: "Reptiles", color: "bg-teal-600" },
    { tag: "Shark", category: "Aquatic", color: "bg-cyan-600" },
    { tag: "Dolphin", category: "Aquatic", color: "bg-sky-500" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground mb-6">
            Smart Gallery
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our AI-tagged photo collection of wildlife moments captured by visitors and staff
          </p>
        </div>

        {/* Category Tags */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          <Button variant="default">All Photos</Button>
          <Button variant="outline">Mammals</Button>
          <Button variant="outline">Birds</Button>
          <Button variant="outline">Reptiles</Button>
          <Button variant="outline">Aquatic Life</Button>
          <Button variant="outline">Visitor Area</Button>
        </div>

        {/* Gallery Grid - Placeholder */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-nature-lg transition-smooth group cursor-pointer">
              <div className={`aspect-video ${item.color} relative flex items-center justify-center`}>
                <Camera className="w-16 h-16 text-white/30" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-smooth" />
              </div>
              <div className="p-4">
                <h3 className="font-heading text-xl font-semibold mb-1">{item.tag}</h3>
                <p className="text-sm text-muted-foreground">{item.category}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Upload Section */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto p-8">
            <Camera className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="font-heading text-2xl font-bold mb-3">Share Your Wildlife Moments</h3>
            <p className="text-muted-foreground mb-6">
              Upload your photos and our AI will automatically tag them with animal names and locations
            </p>
            <Button variant="default" size="lg">
              Upload Photos
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
