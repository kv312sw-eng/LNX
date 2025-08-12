import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, TrendingUp, DollarSign, BarChart } from "lucide-react";

const Trading = () => {
  const exchanges = [
    {
      name: "Uniswap",
      type: "DEX",
      pair: "LERA/ETH",
      status: "Live",
      url: "#",
    },
    {
      name: "SushiSwap", 
      type: "DEX",
      pair: "LERA/USDT",
      status: "Coming Soon",
      url: "#",
    },
    {
      name: "Binance",
      type: "CEX",
      pair: "LERA/USDT",
      status: "Planned",
      url: "#",
    },
  ];

  return (
    <div className="pt-16 lg:pt-20">
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        {/* Header */}
        <div className="py-16 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-dark-blue mb-6">
            Trading & Exchanges
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto px-4">
            Buy, sell, and trade LERA tokens on leading cryptocurrency exchanges
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Live Price Card */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5 text-primary-blue" />
                  Live Price Data
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <span className="text-gray-600">Current Price</span>
                    <span className="font-bold text-2xl text-success-green">$0.0247</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <span className="text-gray-600">24h Volume</span>
                    <span className="font-bold text-lg">$125,430</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <span className="text-gray-600">Market Cap</span>
                    <span className="font-bold text-lg">$24,700</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <span className="text-gray-600">24h Change</span>
                    <span className="font-bold text-lg text-success-green">+12.5%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <DollarSign className="mr-2 h-5 w-5 text-gold-accent" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  className="w-full bg-gradient-to-r from-primary-blue to-gold-accent text-white py-6 text-lg font-semibold rounded-xl hover:shadow-lg"
                  data-testid="buy-on-uniswap"
                >
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Buy on Uniswap
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-2 border-primary-blue text-primary-blue py-6 text-lg font-semibold rounded-xl hover:bg-primary-blue hover:text-white"
                  data-testid="add-liquidity"
                >
                  <BarChart className="mr-2 h-5 w-5" />
                  Add Liquidity
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-2 border-gray-300 text-gray-700 py-6 text-lg font-semibold rounded-xl hover:bg-gray-50"
                  data-testid="view-chart"
                >
                  <TrendingUp className="mr-2 h-5 w-5" />
                  View Trading Chart
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Available Exchanges */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-dark-blue mb-8 text-center">
              Available Exchanges
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {exchanges.map((exchange, index) => (
                <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-bold text-dark-blue mb-2">{exchange.name}</h3>
                    <p className="text-gray-600 mb-2">{exchange.type}</p>
                    <p className="text-sm text-gray-500 mb-4">{exchange.pair}</p>
                    <div className="mb-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          exchange.status === "Live"
                            ? "bg-success-green text-white"
                            : exchange.status === "Coming Soon"
                            ? "bg-warning-orange text-white"
                            : "bg-gray-200 text-gray-700"
                        }`}
                      >
                        {exchange.status}
                      </span>
                    </div>
                    <Button
                      variant={exchange.status === "Live" ? "default" : "secondary"}
                      className="w-full"
                      disabled={exchange.status !== "Live"}
                      data-testid={`exchange-${exchange.name.toLowerCase()}`}
                    >
                      {exchange.status === "Live" ? "Trade Now" : exchange.status}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* How to Buy Guide */}
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl text-center">How to Buy LERA Tokens</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    1
                  </div>
                  <h4 className="font-semibold mb-2">Set Up Wallet</h4>
                  <p className="text-sm text-gray-600">
                    Install MetaMask or connect your preferred Ethereum wallet
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    2
                  </div>
                  <h4 className="font-semibold mb-2">Get ETH</h4>
                  <p className="text-sm text-gray-600">
                    Purchase ETH from an exchange and transfer to your wallet
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    3
                  </div>
                  <h4 className="font-semibold mb-2">Visit Uniswap</h4>
                  <p className="text-sm text-gray-600">
                    Go to Uniswap and connect your wallet to the platform
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    4
                  </div>
                  <h4 className="font-semibold mb-2">Swap ETH for LERA</h4>
                  <p className="text-sm text-gray-600">
                    Enter LERA contract address and swap your ETH for LERA tokens
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Trading;
