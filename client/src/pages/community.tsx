import CommunityLinks from "@/components/sections/community-links";

const Community = () => {
  return (
    <div className="pt-16 lg:pt-20">
      <div className="min-h-screen bg-white">
        <div className="py-16 text-center bg-gradient-to-br from-gray-50 to-blue-50">
          <h1 className="text-4xl lg:text-5xl font-bold text-dark-blue mb-6">
            Join Our Community
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto px-4">
            Connect with thousands of LERA holders and stay updated on the latest developments
          </p>
        </div>
        <CommunityLinks />
      </div>
    </div>
  );
};

export default Community;
