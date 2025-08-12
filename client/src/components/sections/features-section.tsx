import { Shield, Flame, Users, TrendingUp } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Shield,
      title: "Ultra Secure",
      description:
        "Built with OpenZeppelin standards and audited smart contracts for maximum security",
      color: "from-primary-blue to-blue-600",
    },
    {
      icon: Flame,
      title: "Deflationary",
      description:
        "Burnable token mechanism creates scarcity and potential value appreciation over time",
      color: "from-gold-accent to-orange-500",
    },
    {
      icon: Users,
      title: "Community Driven",
      description:
        "Strong community governance with transparent decision-making and regular AMAs",
      color: "from-success-green to-green-600",
    },
    {
      icon: TrendingUp,
      title: "Growth Potential",
      description:
        "Strategic partnerships and exchange listings planned for sustainable growth",
      color: "from-purple-500 to-indigo-600",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-dark-gray to-darker-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Why Choose LeraToken?
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Built with cutting-edge technology and designed for the future of decentralized
            finance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
                data-testid={`feature-${feature.title.toLowerCase().replace(" ", "-")}`}
              >
                <div
                  className={`w-20 h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg`}
                >
                  <IconComponent className="text-white h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
