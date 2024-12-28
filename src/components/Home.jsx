import React, { useState, useEffect } from "react";
import Card from "./Card";

const Home = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000); 
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445]">
      <div className="loader border-t-4 border-b-4 border-blue-500 w-12 h-12 rounded-full animate-spin"></div>
    </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] min-h-screen md:ml-72 text-white p-4 md:p-6">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-1">
          Welcome back, Mark Johnson 👋
        </h1>
        <p className="text-gray-400 text-sm">Glad to see you again! Ask me anything.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <Card title="Satisfaction Rate">
          <div className="flex items-center justify-center">
            <p className="text-3xl md:text-4xl font-bold">95%</p>
          </div>
        </Card>

        <Card title="Brand Defense">
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold">9.3</p>
            <p className="text-gray-400 text-sm">Safety Trust Score</p>
          </div>
        </Card>

        <Card title="Active Users">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xl md:text-2xl font-semibold">2,984</p>
              <p className="text-gray-400 text-sm">Weekly Users</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-semibold">2,405</p>
              <p className="text-gray-400 text-sm">Daily Users</p>
            </div>
          </div>
        </Card>

        <Card title="Attack Surface" className="col-span-1 md:col-span-2">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400">
                  <th>Type</th>
                  <th>Count</th>
                  <th>Completion</th>
                </tr>
              </thead>
              <tbody>
                {[{ type: "Detected", count: 85, progress: "45%" },
                  { type: "Takedown-in-Progress", count: 17, progress: "30%" },
                  { type: "Resolved", count: 33, progress: "95%" },
                ].map((row, idx) => (
                  <tr key={idx} className="border-t border-gray-700">
                    <td className="py-2">{row.type}</td>
                    <td>{row.count}</td>
                    <td>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: row.progress }}
                        ></div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Security Advisories" className="col-span-1 md:col-span-2">
          <ul className="space-y-3">
            <li className="text-gray-300">
              <strong>Kernel Update</strong>: Addressed CVE-2023-3382 vulnerability.
            </li>
            <li className="text-gray-300">
              <strong>Ransomware Threat</strong>: LokiBot actors detected.
            </li>
          </ul>
        </Card>

        <Card title="Explore">
          <ul className="space-y-2">
            {["Assets Inventory", "Attack Surface", "Brand Defense"].map((item) => (
              <li key={item} className="hover:text-blue-400 cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Most Attack Platform">
          <div className="text-center">
            <p className="text-2xl md:text-3xl font-bold text-blue-400 mb-2">
              Web Applications
            </p>
            <p className="text-gray-300 text-sm">
              60% of cyber attacks target web apps.
            </p>
          </div>
        </Card>

        <Card title="Most Trending Cyber Crime">
          <div className="text-center">
            <p className="text-xl md:text-2xl font-bold text-blue-400 mb-2">
              Phishing Attacks
            </p>
            <p className="text-gray-300 text-sm">
              Phishing accounted for 40% of incidents.
            </p>
          </div>
        </Card>

        <Card title="Cyber Crime Reports in India (2022)">
          <div className="text-center">
            <p className="text-xl md:text-2xl font-semibold text-blue-400 mb-2">
              Uttar Pradesh
            </p>
            <p className="text-gray-300 text-sm">
              Highest number of cyber crime cases reported.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Home;
