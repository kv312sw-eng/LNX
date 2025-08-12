import { CheckCircle, Clock, Hourglass } from "lucide-react";

const RoadmapTimeline = () => {
  const roadmapItems = [
    {
      quarter: "Q1 2025",
      title: "Launch",
      status: "completed",
      items: [
        "Smart Contract Development",
        "Security Audit Complete",
        "Website Launch",
        "Token Deployment",
      ],
    },
    {
      quarter: "Q2 2025",
      title: "Growth",
      status: "in_progress",
      items: [
        "Uniswap Listing",
        "Marketing Campaign",
        "Partnership Announcements",
        "Community 10,000+",
      ],
    },
    {
      quarter: "Q3 2025",
      title: "Scale",
      status: "planned",
      items: [
        "CEX Listings",
        "Mobile App",
        "Staking Platform",
        "DeFi Integrations",
      ],
    },
    {
      quarter: "Q4 2025",
      title: "Ecosystem",
      status: "planned",
      items: [
        "NFT Collections",
        "DAO Launch",
        "Cross-chain Bridge",
        "Institutional Clients",
      ],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-success-green" />;
      case "in_progress":
        return <Clock className="w-4 h-4 text-warning-orange" />;
      default:
        return <Hourglass className="w-4 h-4 text-primary-blue" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "from-success-green/10 to-success-green/20 border-success-green/20";
      case "in_progress":
        return "from-warning-orange/10 to-warning-orange/20 border-warning-orange/20";
      default:
        return "from-primary-blue/10 to-primary-blue/20 border-primary-blue/20";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-success-green text-white";
      case "in_progress":
        return "bg-warning-orange text-white";
      default:
        return "bg-primary-blue text-white";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "COMPLETED";
      case "in_progress":
        return "IN PROGRESS";
      default:
        return "PLANNED";
    }
  };

  const getTimelineDotColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-success-green";
      case "in_progress":
        return "bg-warning-orange";
      default:
        return "bg-primary-blue";
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary-blue to-gold-accent hidden lg:block"></div>

          <div className="space-y-12">
            {roadmapItems.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`relative flex lg:items-center lg:justify-between ${
                    !isEven ? "lg:flex-row-reverse" : ""
                  }`}
                  data-testid={`roadmap-item-${item.quarter.toLowerCase().replace(" ", "-")}`}
                >
                  <div className={`lg:w-5/12 ${!isEven ? "" : "lg:text-right"}`}>
                    <div
                      className={`bg-gradient-to-br ${getStatusColor(
                        item.status
                      )} rounded-xl p-6 border`}
                    >
                      <div
                        className={`flex items-center mb-4 ${
                          !isEven ? "" : "lg:justify-end"
                        }`}
                      >
                        <span
                          className={`${getStatusBadge(
                            item.status
                          )} px-3 py-1 rounded-full text-sm font-semibold`}
                        >
                          {getStatusText(item.status)}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold text-dark-blue mb-3">
                        {item.quarter} - {item.title}
                      </h3>
                      <ul className="space-y-2 text-gray-600">
                        {item.items.map((task, taskIndex) => (
                          <li
                            key={taskIndex}
                            className={`flex items-center ${
                              !isEven ? "" : "lg:justify-end"
                            }`}
                          >
                            <span className={!isEven ? "order-1" : "lg:order-2"}>
                              {getStatusIcon(item.status)}
                            </span>
                            <span
                              className={`${
                                !isEven ? "ml-2" : "mr-2 lg:order-1"
                              }`}
                            >
                              {task}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div
                    className={`hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 ${getTimelineDotColor(
                      item.status
                    )} rounded-full border-4 border-white shadow-lg`}
                  ></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapTimeline;
