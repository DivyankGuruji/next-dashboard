"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { foods } from "@/data/mock";
import DonutChart from "@/components/DonutChart";
import RatingCircles from "@/components/RatingCircles";
import LineChart from "@/components/LineChart";
import BarChart from "@/components/BarChart";






export default function DashboardPage() {
  const [query, setQuery] = useState("");

  const filteredFoods = foods.filter((f) =>
    f.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex bg-gray-300 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Header onSearch={setQuery} />

        <main className="space-y-0.5">
        <div className="bg-white text-gray-900 text-2xl font-bold p-[20px]">Dashboard</div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0.5 -translate-y-1">
            <div className="lg:col-span-2 bg-white p-4">
              <div className="flex justify-between items-center">
                <h3 className="text-gray-700 font-medium">Revenue</h3>
                <button className="text-sm text-blue-600">View Report</button>
              </div>

              <p className="text-2xl font-bold text-gray-900 mt-2">
                IDR 7.852.000
              </p>

              <p className="text-green-600 text-sm mt-1">
                ↑ 2.1% <span className="text-gray-500">vs last week</span>
              </p>

              <p className="text-sm text-gray-500 mt-2">
                Sales from 1–12 Dec, 2020
              </p>

              <div>
                <BarChart />
              </div>

              <div className="flex gap-6 mt-4 text-sm text-gray-600">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#4F5DFF] rounded-full" />
                  Last 6 days
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-gray-300 rounded-full" />
                  Last Week
                </span>
              </div>
            </div>

            <div className="bg-white p-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-gray-700 font-medium">Order Time</h3>
                  <p className="text-xs text-gray-500">From 1–6 Dec, 2020</p>
                </div>
                <button className="text-sm text-blue-600">View Report</button>
              </div>

              <div className="mt-6 flex justify-center">
                <DonutChart />
              </div>

              <div className="mt-6 flex justify-between text-sm text-gray-700">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#4F5DFF] rounded-full" />
                  Afternoon · 40%
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#7C88FF] rounded-full" />
                  Evening · 32%
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#C7CEFF] rounded-full" />
                  Morning · 28%
                </span>
              </div>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0.5 -translate-y-1">

            <div className="bg-white p-6">
              <h3 className="text-gray-700 font-medium">Your Rating</h3>
              <p className="text-sm text-gray-500 mt-1">
                Lorem ipsum dolor sit amet, consectetur
              </p>

              <div className="mt-6">
                <RatingCircles />
              </div>
            </div>


            <div className="bg-white p-6">
              <h3 className="text-gray-700 font-medium">
                Most Ordered Food
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Adipiscing elit, sed do eiusmod tempor
              </p>

              <ul className="mt-6 divide-y divide-gray-200">
                {filteredFoods.map((food, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between py-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={food.image}
                        alt={food.name}
                        className="w-11 h-11 rounded-full object-cover"
                      />

                      <span className="text-gray-800 text-sm font-medium">
                        {food.name}
                      </span>
                    </div>

                    <span className="text-sm text-gray-600">
                      {food.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>


            <div className="bg-white p-6">
              <div className="flex justify-between items-center">
                <h3 className="text-gray-700 font-medium">Order</h3>
                <button className="text-sm text-blue-600">View Report</button>
              </div>

              <p className="text-2xl font-bold text-gray-900 mt-2">
                2.568
              </p>
              <p className="text-red-600 text-sm mt-1">
                ↓ 2.1% <span className="text-gray-500">vs last week</span>
              </p>

              <p className="text-sm text-gray-500 mt-2">
                Sales from 1–6 Dec, 2020
              </p>

              <div className="mt-4">
                <LineChart />
              </div>

              <div className="flex gap-6 mt-4 text-sm text-gray-600">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-[#4F5DFF] rounded-full" />
                  Last 6 days
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-gray-300 rounded-full" />
                  Last Week
                </span>
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
