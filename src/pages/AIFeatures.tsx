import { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Brain, Camera, MessageSquare, Upload, Loader2, X } from "lucide-react";
import { toast } from "sonner";

const AIFeatures = () => {
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<Array<{ role: string; content: string }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateFile = (file: File): boolean => {
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!allowedTypes.includes(file.type)) {
      toast.error("Please select a JPG or PNG file.");
      return false;
    }

    if (file.size > maxSize) {
      toast.error("File size must be less than 10MB.");
      return false;
    }

    return true;
  };

  const handleFileSelect = (file: File) => {
    if (validateFile(file)) {
      setSelectedFile(file);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleImageUpload = async () => {
    if (!selectedFile) {
      toast.error("Please select an image first.");
      return;
    }

    setIsUploading(true);

    try {
      // Simulate upload process
      await new Promise(resolve => setTimeout(resolve, 2000));

      toast.success("Image uploaded successfully! AI analysis coming soon.");
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      toast.error("Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleChatSubmit = () => {
    if (!chatInput.trim()) return;
    
    setChatMessages([...chatMessages, { role: "user", content: chatInput }]);
    setChatInput("");
    setIsLoading(true);
    
    // Simulate AI response
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        { 
          role: "assistant", 
          content: "I'm your WildSense AI assistant! To enable real-time responses, connect to Lovable Cloud. I can help you with feeding times, animal locations, and park information." 
        },
      ]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-foreground mb-6">
            AI-Powered Features
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience wildlife through the lens of artificial intelligence
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* AI Animal Identifier */}
          <Card className="shadow-nature-lg">
            <CardHeader>
              <div className="w-16 h-16 rounded-full gradient-forest flex items-center justify-center text-primary-foreground mb-4">
                <Camera className="w-8 h-8" />
              </div>
              <CardTitle className="text-3xl">AI Animal Identifier</CardTitle>
              <CardDescription className="text-base">
                Upload a photo and let our AI identify the animal with detailed information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png"
                onChange={handleFileInputChange}
                className="hidden"
              />
              <div
                className={`border-2 border-dashed rounded-lg p-12 text-center transition-smooth cursor-pointer ${
                  isDragOver
                    ? "border-primary bg-primary/5"
                    : selectedFile
                    ? "border-green-500 bg-green-50"
                    : "border-border hover:border-primary"
                }`}
                onClick={() => fileInputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                {selectedFile ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-center gap-2">
                      <Camera className="w-8 h-8 text-green-600" />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveFile();
                        }}
                        className="p-1 hover:bg-red-100 rounded-full transition-colors"
                      >
                        <X className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                    <div>
                      <p className="font-medium text-green-700">{selectedFile.name}</p>
                      <p className="text-sm text-green-600">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-2">Click to upload or drag and drop</p>
                    <p className="text-sm text-muted-foreground">Supports JPG, PNG up to 10MB</p>
                  </>
                )}
              </div>
              <Button
                variant="default"
                className="w-full"
                size="lg"
                onClick={handleImageUpload}
                disabled={!selectedFile || isUploading}
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Brain className="w-5 h-5 mr-2" />
                    Identify Animal
                  </>
                )}
              </Button>
              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm text-muted-foreground">
                  <strong>How it works:</strong> Our AI analyzes the image and provides the animal's 
                  name, habitat, diet, conservation status, and fun facts!
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-nature-lg">
            <CardHeader>
              <div className="w-16 h-16 rounded-full gradient-forest flex items-center justify-center text-primary-foreground mb-4">
                <MessageSquare className="w-8 h-8" />
              </div>
              <CardTitle className="text-3xl">Wildlife Chat Assistant</CardTitle>
              <CardDescription className="text-base">
                Ask questions about animals, feeding times, and park information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-64 bg-muted rounded-lg p-4 overflow-y-auto space-y-3">
                {chatMessages.length === 0 ? (
                  <div className="text-center text-muted-foreground py-8">
                    <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>Ask me anything about the park!</p>
                    <p className="text-sm mt-2">Try: "Where can I find the lions?"</p>
                  </div>
                ) : (
                  chatMessages.map((msg, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground ml-8"
                          : "bg-secondary mr-8"
                      }`}
                    >
                      {msg.content}
                    </div>
                  ))
                )}
                {isLoading && (
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm">AI is thinking...</span>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <Textarea
                  placeholder="Ask about animals, feeding times, or park info..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleChatSubmit();
                    }
                  }}
                  className="resize-none"
                  rows={2}
                />
              </div>
              <Button 
                variant="default" 
                className="w-full" 
                size="lg"
                onClick={handleChatSubmit}
                disabled={!chatInput.trim() || isLoading}
              >
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Info Banner */}
        <Card className="mt-12 max-w-4xl mx-auto bg-primary/5 border-primary/20">
          <CardContent className="p-6 text-center">
            <Brain className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-heading text-xl font-bold mb-2">Power Up These Features</h3>
            <p className="text-muted-foreground mb-4">
              Connect to Lovable Cloud to enable real-time AI animal identification and intelligent chat responses!
            </p>
            <Button variant="default">
              Enable AI Features
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AIFeatures;
