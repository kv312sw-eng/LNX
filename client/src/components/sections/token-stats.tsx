import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, PieChart, Lock, ExternalLink, CheckCircle } from "lucide-react";

const TokenStats = () => {
  const tokenomics = [
    { label: "Public Sale", percentage: "60%" },
    { label: "Team & Advisors", percentage: "20%" },
    { label: "Development", percentage: "15%" },
    { label: "Marketing", percentage: "5%" },
  ];

  const securityFeatures = [
    "Pausable Contract",
    "Burnable Tokens", 
    "Owner Controls",
    "OpenZeppelin Standards",
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-darker-blue to-dark-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Modern blockchain technology visualization"
              className="rounded-2xl shadow-2xl w-full border border-gold-accent/20"
            />
          </div>

          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-8">
              Token <span className="text-gold-accent">Specifications</span>
            </h2>

            <div className="space-y-6">
              {/* Technical Details */}
              <Card className="shadow-2xl bg-medium-gray/90 border border-gold-accent/20">
                <CardContent className="p-6">
                  <h3 className="font-bold text-white mb-4 flex items-center">
                    <Settings className="text-gold-accent mr-3 h-5 w-5" />
                    Technical Details
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-400 text-sm">Token Name</p>
                      <p className="font-bold text-white">Lera Token</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Symbol</p>
                      <p className="font-bold text-white">LERA</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Standard</p>
                      <p className="font-bold text-white">ERC-20</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Network</p>
                      <p className="font-bold text-white">Ethereum</p>
                    </div>
                    <div className="sm:col-span-2">
                      <p className="text-gray-400 text-sm">Total Supply</p>
                      <p className="font-bold text-xl font-mono text-gold-accent">1,000,000 LERA</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tokenomics */}
              <Card className="shadow-2xl bg-medium-gray/90 border border-gold-accent/20">
                <CardContent className="p-6">
                  <h3 className="font-bold text-white mb-4 flex items-center">
                    <PieChart className="text-success-green mr-3 h-5 w-5" />
                    Tokenomics
                  </h3>
                  <div className="space-y-3">
                    {tokenomics.map((item, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-gray-300">{item.label}</span>
                        <span className="font-bold text-white">{item.percentage}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Security Features */}
              <Card className="shadow-2xl bg-medium-gray/90 border border-gold-accent/20">
                <CardContent className="p-6">
                  <h3 className="font-bold text-white mb-4 flex items-center">
                    <Lock className="text-gold-accent mr-3 h-5 w-5" />
                    Security Features
                  </h3>
                  <div className="space-y-2">
                    {securityFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <CheckCircle className="text-success-green mr-3 h-4 w-4" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Button
                className="w-full bg-gradient-to-r from-gold-accent to-accent-purple text-darker-blue px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border border-gold-accent/20"
                data-testid="view-etherscan-button"
              >
                <ExternalLink className="mr-2 h-5 w-5" />
                View on Etherscan
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TokenStats;
