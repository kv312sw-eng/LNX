import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Rocket, ShoppingCart, FileText, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const HeroSection = () => {
  const { toast } = useToast();

  const copyContractAddress = () => {
    navigator.clipboard.writeText("0x742d35Cc6aB8...");
    toast({
      title: "Copied!",
      description: "Contract address copied to clipboard",
    });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-blue/10 rounded-full mix-blend-multiply filter blur-xl animate-float"></div>
        <div
          className="absolute top-3/4 right-1/4 w-72 h-72 bg-gold-accent/10 rounded-full mix-blend-multiply filter blur-xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-success-green/10 rounded-full mix-blend-multiply filter blur-xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in-up">
            <div className="inline-flex items-center bg-primary-blue/10 px-4 py-2 rounded-full text-primary-blue font-medium text-sm mb-6">
              <Rocket className="mr-2 h-4 w-4" />
              Now Live on Ethereum
            </div>

            <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold text-dark-blue leading-tight mb-6">
              The Future of
              <span className="block bg-gradient-to-r from-primary-blue to-gold-accent bg-clip-text text-transparent">
                DeFi is Here
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-gray-600 mb-8 max-w-2xl">
              LeraToken (LERA) is a revolutionary ERC-20 token with{" "}
              <strong>1,000,000 total supply</strong>. Built with OpenZeppelin standards,
              featuring pausable, burnable, and secure architecture.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                className="bg-gradient-to-r from-primary-blue to-gold-accent text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                data-testid="buy-lera-cta"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Buy LERA Now
              </Button>
              <Button
                variant="outline"
                className="border-2 border-primary-blue text-primary-blue px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary-blue hover:text-white transition-all duration-300"
                data-testid="whitepaper-cta"
              >
                <FileText className="mr-2 h-5 w-5" />
                White Paper
              </Button>
            </div>
          </div>

          <div className="animate-slide-in-right">
            {/* Token Stats Card */}
            <Card className="bg-white/80 backdrop-blur-lg shadow-2xl border border-white/20">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-blue to-gold-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold text-2xl">L</span>
                  </div>
                  <h3 className="text-2xl font-bold text-dark-blue">LERA Token</h3>
                  <p className="text-gray-600">ERC-20 Standard</p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <span className="text-gray-600">Price</span>
                    <span className="font-bold text-success-green text-xl">$0.0247</span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <span className="text-gray-600">Market Cap</span>
                    <span className="font-bold text-dark-blue">$24,700</span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <span className="text-gray-600">Total Supply</span>
                    <span className="font-bold text-dark-blue font-mono">1,000,000 LERA</span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <span className="text-gray-600">24h Change</span>
                    <span className="font-bold text-success-green">+12.5%</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-primary-blue/10 to-gold-accent/10 rounded-xl">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">Contract Address</p>
                    <div className="flex items-center justify-center bg-white rounded-lg p-2">
                      <span className="font-mono text-xs text-gray-800 truncate">
                        0x742d35Cc6aB8...
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="ml-2 text-primary-blue hover:text-gold-accent"
                        onClick={copyContractAddress}
                        data-testid="copy-contract-address"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
