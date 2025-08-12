import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiTelegram, SiDiscord, SiX, SiReddit, SiYoutube, SiMedium } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

const CommunityLinks = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Success!",
        description: "You've been subscribed to our newsletter.",
      });
      setEmail("");
    }
  };

  const communityPlatforms = [
    {
      name: "Telegram",
      description: "Join our main discussion group",
      members: "25,000+ Members",
      icon: SiTelegram,
      color: "from-blue-500 to-blue-600",
      url: "#",
    },
    {
      name: "Discord",
      description: "Community gaming and events",
      members: "15,000+ Members",
      icon: SiDiscord,
      color: "from-indigo-500 to-purple-600",
      url: "#",
    },
    {
      name: "Twitter",
      description: "Latest news and updates",
      members: "50,000+ Followers",
      icon: SiX,
      color: "from-blue-400 to-blue-500",
      url: "#",
    },
    {
      name: "Reddit",
      description: "In-depth discussions",
      members: "8,000+ Members",
      icon: SiReddit,
      color: "from-orange-500 to-red-500",
      url: "#",
    },
    {
      name: "YouTube",
      description: "Educational content",
      members: "12,000+ Subscribers",
      icon: SiYoutube,
      color: "from-red-500 to-red-600",
      url: "#",
    },
    {
      name: "Medium",
      description: "Technical articles",
      members: "5,000+ Followers",
      icon: SiMedium,
      color: "from-gray-800 to-black",
      url: "#",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {communityPlatforms.map((platform, index) => {
            const IconComponent = platform.icon;
            return (
              <a
                key={index}
                href={platform.url}
                className={`group bg-gradient-to-br ${platform.color} rounded-2xl p-8 text-white text-center hover:shadow-2xl transition-all duration-300 hover:transform hover:-translate-y-2 block`}
                data-testid={`community-${platform.name.toLowerCase()}`}
              >
                <IconComponent className="text-5xl mb-4 mx-auto group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold mb-2">{platform.name}</h3>
                <p className="opacity-90 mb-4">{platform.description}</p>
                <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-semibold">
                  {platform.members}
                </span>
              </a>
            );
          })}
        </div>

        {/* Newsletter Signup */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-r from-primary-blue to-gold-accent text-white shadow-2xl">
            <CardContent className="p-8 text-center">
              <h3 className="text-3xl font-bold mb-4">Stay Updated</h3>
              <p className="text-lg mb-6 opacity-90">
                Subscribe to our newsletter for exclusive updates and announcements
              </p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="max-w-md mx-auto flex flex-col sm:flex-row gap-4"
              >
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-full text-gray-900 border-none focus:ring-2 focus:ring-white"
                  required
                  data-testid="newsletter-email-input"
                />
                <Button
                  type="submit"
                  className="bg-white text-primary-blue px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                  data-testid="newsletter-subscribe-button"
                >
                  Subscribe
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Community Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-primary-blue mb-2">100K+</div>
            <div className="text-gray-600">Total Community Members</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary-blue mb-2">25</div>
            <div className="text-gray-600">Countries Represented</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary-blue mb-2">50+</div>
            <div className="text-gray-600">Community Events</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary-blue mb-2">24/7</div>
            <div className="text-gray-600">Community Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunityLinks;
