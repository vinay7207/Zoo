import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Clock, MapPin, Ticket, Users, DollarSign } from "lucide-react";
import { toast } from "sonner";

const Visit = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    visitors: "2",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Booking submitted! Check your email for confirmation.");
    setFormData({ name: "", email: "", date: "", visitors: "2" });
  };

  const ticketPrices = [
    { type: "Adult", price: "$25", description: "Ages 13 and up" },
    { type: "Child", price: "$15", description: "Ages 3-12" },
    { type: "Senior", price: "$20", description: "Ages 65 and up" },
    { type: "Family Pass", price: "$70", description: "2 adults + 2 children" },
  ];

  const parkInfo = [
    { icon: <Clock className="w-6 h-6" />, label: "Hours", value: "9:00 AM - 6:00 PM Daily" },
    { icon: <MapPin className="w-6 h-6" />, label: "Location", value: "123 Wildlife Avenue, Nature City" },
    { icon: <Calendar className="w-6 h-6" />, label: "Best Time", value: "Mornings or Late Afternoons" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground mb-6">
            Plan Your Visit
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Book your tickets and prepare for an unforgettable wildlife adventure
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-nature-lg">
              <CardHeader>
                <CardTitle className="text-3xl flex items-center gap-3">
                  <Ticket className="w-8 h-8 text-primary" />
                  Book Your Tickets
                </CardTitle>
                <CardDescription className="text-base">
                  Reserve your spot and skip the queue
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Visit Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="visitors">Number of Visitors</Label>
                      <Input
                        id="visitors"
                        type="number"
                        min="1"
                        max="20"
                        value={formData.visitors}
                        onChange={(e) => setFormData({ ...formData, visitors: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Estimated Total</span>
                      <span className="text-2xl font-bold text-primary">
                        ${parseInt(formData.visitors) * 25}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Based on {formData.visitors} adult ticket{parseInt(formData.visitors) > 1 ? "s" : ""} at $25 each
                    </p>
                  </div>

                  <Button type="submit" variant="default" size="lg" className="w-full">
                    <Ticket className="w-5 h-5 mr-2" />
                    Complete Booking
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            {/* Park Information */}
            <Card className="shadow-nature-md">
              <CardHeader>
                <CardTitle className="text-2xl">Park Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {parkInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <p className="font-medium text-sm text-muted-foreground">{info.label}</p>
                      <p className="text-foreground">{info.value}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Ticket Prices */}
            <Card className="shadow-nature-md">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <DollarSign className="w-6 h-6 text-primary" />
                  Ticket Prices
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {ticketPrices.map((ticket, index) => (
                  <div key={index} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium">{ticket.type}</p>
                      <p className="text-sm text-muted-foreground">{ticket.description}</p>
                    </div>
                    <p className="text-xl font-bold text-primary">{ticket.price}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* AI Feature Teaser */}
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-4 text-center">
                <Users className="w-10 h-10 text-primary mx-auto mb-2" />
                <p className="text-sm font-medium mb-1">AI-Powered Recommendations</p>
                <p className="text-xs text-muted-foreground">
                  Get personalized visit suggestions based on weather and crowd data
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visit;
