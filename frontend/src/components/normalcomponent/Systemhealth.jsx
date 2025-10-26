import React from "react";
import { Database, Server, Zap, Globe } from "lucide-react";

const services = [
  {
    name: "MongoDB",
    status: "Healthy",
    latency: "22ms latency",
    color: "bg-green-100 text-green-700",
    icon: <Database size={24} className="text-green-600" />,
    chartColor: "green",
  },
  {
    name: "Redis",
    status: "Connected",
    latency: "10ms response",
    color: "bg-green-100 text-green-700",
    icon: <Zap size={24} className="text-green-600" />,
    chartColor: "green",
  },
  {
    name: "Queue Worker",
    status: "Delayed",
    latency: "3 jobs retrying",
    color: "bg-yellow-100 text-yellow-700",
    icon: <Server size={24} className="text-yellow-600" />,
    chartColor: "yellow",
  },
  {
    name: "API",
    status: "Online",
    latency: "120ms avg latency",
    color: "bg-green-100 text-green-700",
    icon: <Globe size={24} className="text-green-600" />,
    chartColor: "green",
  },
];

const Systemhealth = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">System Health</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
        {services.map((service) => (
          <div
            key={service.name}
            className="bg-white rounded-xl shadow-sm p-5 flex items-start justify-between border border-gray-100 hover:shadow-md transition-all"
          >
            {/* Left Section */}
            <div className="flex items-start gap-3">
              <div className="bg-gray-100 p-2 rounded-lg">{service.icon}</div>
              <div>
                <h3 className="font-semibold text-gray-800">{service.name}</h3>
                <span
                  className={`inline-block text-sm mt-1 px-2 py-0.5 rounded-md font-medium ${service.color}`}
                >
                  {service.status}
                </span>
                <p className="text-sm text-gray-500 mt-1">{service.latency}</p>
              </div>
            </div>

            {/* Right Section (mini fake chart) */}
            <div className="flex items-end space-x-1 h-10 mt-2">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 rounded-sm bg-${service.chartColor}-400`}
                  style={{
                    height: `${Math.random() * 20 + 10}px`,
                    opacity: 0.7,
                  }}
                ></div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Systemhealth;
