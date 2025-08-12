import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, Code, Shield, BookOpen, Gavel } from "lucide-react";

const Documentation = () => {
  const documents = [
    {
      title: "White Paper",
      description: "Complete technical overview and business model",
      icon: FileText,
      type: "PDF",
      size: "2.5 MB",
      status: "Available",
    },
    {
      title: "Technical Documentation",
      description: "Smart contract specifications and API docs",
      icon: Code,
      type: "Web",
      size: "-",
      status: "Available",
    },
    {
      title: "Security Audit Report",
      description: "Third-party security audit results",
      icon: Shield,
      type: "PDF",
      size: "1.2 MB",
      status: "Available",
    },
    {
      title: "User Guide",
      description: "Step-by-step instructions for users",
      icon: BookOpen,
      type: "PDF",
      size: "800 KB",
      status: "Available",
    },
    {
      title: "Legal Documentation",
      description: "Terms, privacy policy, and legal disclaimers",
      icon: Gavel,
      type: "Web",
      size: "-",
      status: "Available",
    },
  ];

  return (
    <div className="pt-16 lg:pt-20">
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Header */}
        <div className="py-16 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-dark-blue mb-6">
            Documentation
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto px-4">
            Access all technical documentation, guides, and legal documents for LeraToken
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          {/* Featured Document */}
          <div className="mb-12">
            <Card className="bg-gradient-to-r from-primary-blue to-gold-accent text-white shadow-2xl">
              <CardContent className="p-8 text-center">
                <FileText className="w-16 h-16 mx-auto mb-4" />
                <h2 className="text-3xl font-bold mb-4">LeraToken White Paper</h2>
                <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
                  Comprehensive technical documentation covering tokenomics, technology stack,
                  roadmap, and business model.
                </p>
                <Button
                  size="lg"
                  className="bg-white text-primary-blue hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
                  data-testid="download-whitepaper"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download White Paper
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Document Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {documents.map((doc, index) => {
              const IconComponent = doc.icon;
              return (
                <Card
                  key={index}
                  className="shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-1"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <IconComponent className="w-8 h-8 text-primary-blue" />
                      <span className="text-xs bg-success-green text-white px-2 py-1 rounded">
                        {doc.status}
                      </span>
                    </div>
                    <CardTitle className="text-lg">{doc.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm mb-4">{doc.description}</p>
                    <div className="flex justify-between items-center text-xs text-gray-500 mb-4">
                      <span>Type: {doc.type}</span>
                      <span>Size: {doc.size}</span>
                    </div>
                    <Button
                      className="w-full"
                      variant="outline"
                      data-testid={`download-${doc.title.toLowerCase().replace(/\s+/g, "-")}`}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Access Document
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Quick Links */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Code className="mr-2 h-5 w-5 text-primary-blue" />
                  For Developers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="ghost" className="w-full justify-start">
                  Smart Contract Source Code
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  API Documentation
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Integration Guide
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  GitHub Repository
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="mr-2 h-5 w-5 text-success-green" />
                  For Users
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="ghost" className="w-full justify-start">
                  Getting Started Guide
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  How to Buy LERA
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Wallet Setup Tutorial
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  FAQ
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Gavel className="mr-2 h-5 w-5 text-gold-accent" />
                  Legal & Compliance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="ghost" className="w-full justify-start">
                  Terms of Service
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Privacy Policy
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  Legal Disclaimer
                </Button>
                <Button variant="ghost" className="w-full justify-start">
                  KYC/AML Policy
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Documentation;
