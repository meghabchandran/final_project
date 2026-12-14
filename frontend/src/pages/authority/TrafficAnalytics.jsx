
import { useState } from "react";
import {
  Activity,
  Car,
  TrendingUp,
  AlertTriangle,
  ArrowLeft,
  MapPin,
  Clock,
} from "lucide-react";

const trafficData = [
  { location: "MG Road", vehicles: 520, condition: "Heavy", percentage: 90 },
  { location: "Edappally", vehicles: 380, condition: "Moderate", percentage: 70 },
  { location: "Vyttila", vehicles: 450, condition: "Heavy", percentage: 82 },
  { location: "Kaloor", vehicles: 120, condition: "Free Flow", percentage: 25 },
  { location: "Palarivattom", vehicles: 280, condition: "Moderate", percentage: 55 },
];

function TrafficAnalytics() {
  const [period, setPeriod] = useState("Today");

  const stats = [
    {
      title: "Total Vehicles",
      value: "12,480",
      subtitle: "Vehicles monitored",
      icon: Car,
    },
    {
      title: "Free Flow",
      value: "156",
      subtitle: "Roads with smooth traffic",
      icon: Activity,
    },
    {
      title: "Congested Roads",
      value: "67",
      subtitle: "Moderate and heavy traffic",
      icon: AlertTriangle,
    },
    {
      title: "Peak Traffic",
      value: "09:00 AM",
      subtitle: "Highest traffic period",
      icon: TrendingUp,
    },
  ];

  const getConditionStyle = (condition) => {
    if (condition === "Heavy") return "bg-red-100 text-red-700";
    if (condition === "Moderate") return "bg-yellow-100 text-yellow-700";
    return "bg-green-100 text-green-700";
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-medium text-blue-600">
              Traffic Authority / Analytics
            </p>
            <h1 className="text-3xl font-bold text-slate-800">
              Traffic Analytics
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Analyze traffic conditions and road performance across Kochi.
            </p>
          </div>

          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            <ArrowLeft size={17} />
            Back
          </button>
        </div>

        {/* Period Filter */}
        <div className="mb-6 flex flex-wrap gap-2">
          {["Today", "This Week", "This Month"].map((item) => (
            <button
              key={item}
              onClick={() => setPeriod(item)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                period === item
                  ? "bg-blue-700 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>
                  <div className="rounded-lg bg-blue-50 p-3 text-blue-700">
                    <Icon size={21} />
                  </div>
                </div>

                <h2 className="text-3xl font-bold text-slate-800">
                  {stat.value}
                </h2>

                <p className="mt-2 text-xs text-slate-500">
                  {stat.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Traffic Distribution */}
        <div className="mb-8 rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-800">
            Traffic Condition Distribution
          </h2>
          <p className="mb-6 mt-1 text-sm text-slate-500">
            Current distribution of monitored roads
          </p>

          <div className="space-y-5">
            {[
              { name: "Free Flow", count: 156, color: "bg-green-500" },
              { name: "Moderate Traffic", count: 42, color: "bg-yellow-500" },
              { name: "Heavy Traffic", count: 25, color: "bg-orange-500" },
              { name: "Gridlock", count: 25, color: "bg-red-500" },
            ].map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-700">
                    {item.name}
                  </span>
                  <span className="font-bold text-slate-800">
                    {item.count} roads
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${(item.count / 248) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Location Analytics */}
        <div className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-800">
              Location-wise Traffic Analysis
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Traffic density across important Kochi locations
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-slate-200 text-sm text-slate-500">
                  <th className="pb-4 font-semibold">Location</th>
                  <th className="pb-4 font-semibold">Vehicles</th>
                  <th className="pb-4 font-semibold">Traffic Level</th>
                  <th className="pb-4 font-semibold">Density</th>
                </tr>
              </thead>

              <tbody>
                {trafficData.map((item) => (
                  <tr key={item.location} className="border-b border-slate-100">
                    <td className="py-4 font-semibold text-slate-800">
                      <span className="flex items-center gap-2">
                        <MapPin size={16} className="text-blue-600" />
                        {item.location}
                      </span>
                    </td>

                    <td className="py-4 text-sm text-slate-600">
                      {item.vehicles}
                    </td>

                    <td className="py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getConditionStyle(item.condition)}`}>
                        {item.condition}
                      </span>
                    </td>

                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-blue-600"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500">
                          {item.percentage}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Peak Traffic */}
        <div className="mt-8 rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-800">
            Peak Traffic Information
          </h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-blue-50 p-5">
              <Clock className="mb-3 text-blue-700" size={24} />
              <p className="text-sm text-slate-500">Morning Peak</p>
              <h3 className="mt-1 text-2xl font-bold text-slate-800">
                08:00 AM – 10:00 AM
              </h3>
            </div>

            <div className="rounded-lg bg-blue-50 p-5">
              <Clock className="mb-3 text-blue-700" size={24} />
              <p className="text-sm text-slate-500">Evening Peak</p>
              <h3 className="mt-1 text-2xl font-bold text-slate-800">
                05:00 PM – 07:00 PM
              </h3>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          IntelliTraffic AI · Traffic Analytics · Demo data
        </p>

      </div>
    </div>
  );
}

export default TrafficAnalytics;
