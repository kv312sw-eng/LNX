import TeamGrid from "@/components/sections/team-grid";

const Team = () => {
  return (
    <div className="pt-16 lg:pt-20">
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="py-16 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-dark-blue mb-6">
            Meet Our Team
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto px-4">
            Experienced professionals dedicated to building the future of decentralized finance
          </p>
        </div>
        <TeamGrid />
      </div>
    </div>
  );
};

export default Team;
