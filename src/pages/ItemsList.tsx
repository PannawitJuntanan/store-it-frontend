/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import { Search, Eye, Plus } from "lucide-react";

export default function ItemsList() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/items").then((res) => setItems(res.data));
  }, []);

  const filteredItems = items.filter(
    (i: any) =>
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.rfidTag.includes(search),
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Inventory Items</h1>
        <Link
          to="/items/add"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} /> Add New Item
        </Link>
      </div>
      <div className="flex justify-between mb-6">
        {/* <h1 className="text-2xl font-bold">Inventory Items</h1> */}
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />

          <input
            className="pl-10 pr-4 py-2 border rounded-lg"
            placeholder="Search name or RFID..."
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">RFID Tag</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item: any) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="p-4 font-medium">{item.name}</td>
                <td className="p-4 text-sm font-mono text-gray-500">
                  {item.rfidTag}
                </td>
                <td className="p-4">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${item.status === "AVAILABLE" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}
                  >
                    {item.status}
                  </span>
                </td>
                <td className="p-4">
                  <Link
                    to={`/items/${item.rfidTag}`}
                    className="text-blue-600 hover:underline flex items-center gap-1"
                  >
                    <Eye size={16} /> Details
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
