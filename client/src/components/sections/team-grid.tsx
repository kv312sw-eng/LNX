import { Card, CardContent } from "@/components/ui/card";
import { SiLinkedin, SiX, SiGithub } from "react-icons/si";

const TeamGrid = () => {
  const teamMembers = [
    {
      name: "Alex Johnson",
      position: "CEO & Founder",
      bio: "10+ years in blockchain technology and cryptocurrency. Former Goldman Sachs analyst.",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300",
      linkedinUrl: "#",
      twitterUrl: "#",
    },
    {
      name: "Sarah Chen",
      position: "CTO",
      bio: "Smart contract expert with 8+ years in DeFi. Former Ethereum Foundation developer.",
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300",
      linkedinUrl: "#",
      githubUrl: "#",
    },
    {
      name: "Michael Rodriguez",
      position: "CMO",
      bio: "Marketing strategist specializing in crypto projects. Built communities for 3 successful tokens.",
      imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300",
      linkedinUrl: "#",
      twitterUrl: "#",
    },
    {
      name: "Emily Zhang",
      position: "CFO", 
      bio: "Financial expert with 12+ years in traditional finance and DeFi. CPA certified.",
      imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&h=300",
      linkedinUrl: "#",
      twitterUrl: "#",
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:transform hover:-translate-y-2"
              data-testid={`team-member-${member.name.toLowerCase().replace(" ", "-")}`}
            >
              <CardContent className="p-8 text-center">
                <img
                  src={member.imageUrl}
                  alt={`Professional portrait of ${member.name}`}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-primary-blue/20"
                />
                <h3 className="text-xl font-bold text-dark-blue mb-2">{member.name}</h3>
                <p className="text-primary-blue font-semibold mb-3">{member.position}</p>
                <p className="text-gray-600 text-sm mb-4">{member.bio}</p>
                <div className="flex justify-center space-x-3">
                  {member.linkedinUrl && (
                    <a
                      href={member.linkedinUrl}
                      className="text-primary-blue hover:text-gold-accent transition-colors"
                      data-testid={`${member.name.toLowerCase().replace(" ", "-")}-linkedin`}
                    >
                      <SiLinkedin className="w-5 h-5" />
                    </a>
                  )}
                  {member.twitterUrl && (
                    <a
                      href={member.twitterUrl}
                      className="text-primary-blue hover:text-gold-accent transition-colors"
                      data-testid={`${member.name.toLowerCase().replace(" ", "-")}-twitter`}
                    >
                      <SiX className="w-5 h-5" />
                    </a>
                  )}
                  {member.githubUrl && (
                    <a
                      href={member.githubUrl}
                      className="text-primary-blue hover:text-gold-accent transition-colors"
                      data-testid={`${member.name.toLowerCase().replace(" ", "-")}-github`}
                    >
                      <SiGithub className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamGrid;
