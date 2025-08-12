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
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-darker-blue via-dark-blue to-dark-gray overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gold-accent/20 rounded-full mix-blend-screen filter blur-xl animate-float"></div>
        <div
          className="absolute top-3/4 right-1/4 w-72 h-72 bg-accent-purple/15 rounded-full mix-blend-screen filter blur-xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-primary-blue/15 rounded-full mix-blend-screen filter blur-xl animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in-up">
            <div className="inline-flex items-center bg-gold-accent/20 px-4 py-2 rounded-full text-gold-accent font-medium text-sm mb-6 border border-gold-accent/30">
              <Rocket className="mr-2 h-4 w-4" />
              Now Live on Ethereum
            </div>

            <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6">
              The Future of
              <span className="block bg-gradient-to-r from-gold-accent to-accent-purple bg-clip-text text-transparent">
                DeFi is Here
              </span>
            </h1>

            <p className="text-lg lg:text-xl text-gray-300 mb-8 max-w-2xl">
              LeraToken (LERA) is a revolutionary ERC-20 token with{" "}
              <strong>1,000,000 total supply</strong>. Built with OpenZeppelin standards,
              featuring pausable, burnable, and secure architecture.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                className="bg-gradient-to-r from-gold-accent to-accent-purple text-darker-blue px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-gold-accent/20"
                data-testid="buy-lera-cta"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Buy LERA Now
              </Button>
              <Button
                variant="outline"
                className="border-2 border-gold-accent text-gold-accent px-8 py-4 rounded-full font-semibold text-lg hover:bg-gold-accent hover:text-darker-blue transition-all duration-300 bg-transparent"
                data-testid="whitepaper-cta"
              >
                <FileText className="mr-2 h-5 w-5" />
                White Paper
              </Button>
            </div>
          </div>

          <div className="animate-slide-in-right">
            {/* Token Stats Card */}
            <Card className="bg-medium-gray/90 backdrop-blur-lg shadow-2xl border border-gold-accent/20">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-gold-accent to-accent-purple rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <span className="text-darker-blue font-bold text-2xl">L</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">LERA Token</h3>
                  <p className="text-gray-300">ERC-20 Standard</p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-dark-gray/60 rounded-xl border border-gold-accent/10">
                    <span className="text-gray-400">Price</span>
                    <span className="font-bold text-success-green text-xl">$0.0247</span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-dark-gray/60 rounded-xl border border-gold-accent/10">
                    <span className="text-gray-400">Market Cap</span>
                    <span className="font-bold text-white">$24,700</span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-dark-gray/60 rounded-xl border border-gold-accent/10">
                    <span className="text-gray-400">Total Supply</span>
                    <span className="font-bold text-white font-mono">1,000,000 LERA</span>
                  </div>

                  <div className="flex justify-between items-center p-4 bg-dark-gray/60 rounded-xl border border-gold-accent/10">
                    <span className="text-gray-400">24h Change</span>
                    <span className="font-bold text-success-green">+12.5%</span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-gradient-to-r from-gold-accent/10 to-accent-purple/10 rounded-xl border border-gold-accent/20">
                  <div className="text-center">
                    <p className="text-sm text-gray-400 mb-2">Contract Address</p>
                    <div className="flex items-center justify-center bg-darker-blue rounded-lg p-2 border border-gold-accent/20">
                      <span className="font-mono text-xs text-gray-300 truncate">
                        0x742d35Cc6aB8...
                      </span>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="ml-2 text-gold-accent hover:text-accent-purple"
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
