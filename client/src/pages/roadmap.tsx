import RoadmapTimeline from "@/components/sections/roadmap-timeline";

const Roadmap = () => {
  return (
    <div className="pt-16 lg:pt-20">
      <div className="min-h-screen bg-white">
        <div className="py-16 text-center bg-gradient-to-br from-gray-50 to-blue-50">
          <h1 className="text-4xl lg:text-5xl font-bold text-dark-blue mb-6">
            Project Roadmap
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto px-4">
            Our strategic timeline for building the future of LeraToken ecosystem
          </p>
        </div>
        <RoadmapTimeline />
      </div>
    </div>
  );
};

export default Roadmap;
