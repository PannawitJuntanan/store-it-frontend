/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import api from "../api/axios";
import { Package, ArrowUpRight, Clock } from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalItems: 0,
    borrowed: 0,
    pendingTx: 0,
  });
  const [recentTx, setRecentTx] = useState([]);

  useEffect(() => {
    // ดึงข้อมูลสรุป (สมมติสร้าง API หรือกรองจากข้อมูลที่มี)
    const fetchData = async () => {
      const [itemsRes, txRes] = await Promise.all([
        api.get("/items"),
        api.get("/transactions"),
      ]);
      setStats({
        totalItems: itemsRes.data.length,
        borrowed: itemsRes.data.filter((i: any) => i.status === "BORROWED")
          .length,
        pendingTx: txRes.data.filter((t: any) => t.status === "PENDING").length,
      });
      setRecentTx(txRes.data.slice(0, 5)); // เอาแค่ 5 รายการล่าสุด
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold">System Overview</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Items"
          value={stats.totalItems}
          icon={<Package className="text-blue-500" />}
        />
        <StatCard
          title="Borrowed"
          value={stats.borrowed}
          icon={<ArrowUpRight className="text-orange-500" />}
        />
        <StatCard
          title="Pending Requests"
          value={stats.pendingTx}
          icon={<Clock className="text-red-500" />}
        />
      </div>

      {/* Recent Transactions */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
        <div className="divide-y">
          {recentTx.map((tx: any) => (
            <div key={tx.id} className="py-3 flex justify-between items-center">
              <div>
                <p className="font-medium">{tx.item?.name || "Unknown Item"}</p>
                <p className="text-sm text-gray-500">
                  {tx.type} by {tx.requester?.fullName}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs ${tx.status === "COMPLETED" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}
              >
                {tx.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }: any) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
      <div className="p-3 bg-gray-50 rounded-lg">{icon}</div>
    </div>
  );
}
