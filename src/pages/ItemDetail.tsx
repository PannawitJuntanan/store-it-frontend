/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { ArrowLeft, Tag, Monitor, MapPin } from "lucide-react";

export default function ItemDetail() {
  const { rfid } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState<any>(null);

  useEffect(() => {
    api.get(`/items/rfid/${rfid}`).then((res) => setItem(res.data));
  }, [rfid]);

  if (!item) return <div className="p-10">Loading...</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 mb-6"
      >
        <ArrowLeft size={20} /> Back
      </button>

      <div className="bg-white rounded-2xl shadow-sm border p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{item.name}</h1>
            <p className="text-gray-500">Serial: {item.serialNo}</p>
          </div>
          <span
            className={`px-4 py-2 rounded-xl font-bold ${item.status === "AVAILABLE" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}
          >
            {item.status}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <DetailItem icon={<Tag />} label="RFID Tag" value={item.rfidTag} />
            <DetailItem
              icon={<Monitor />}
              label="Category"
              value="IT Equipment"
            />
            <DetailItem
              icon={<MapPin />}
              label="Current Location"
              value={item.currentLocation}
            />
          </div>
          <div className="bg-gray-50 p-4 rounded-xl">
            <h3 className="font-semibold mb-2">Last Scan Info</h3>
            <p className="text-sm text-gray-600">
              Time: {new Date(item.lastSeen).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailItem({ icon, label, value }: any) {
  return (
    <div className="flex items-center gap-4 p-3 border-b">
      <div className="text-gray-400">{icon}</div>
      <div>
        <p className="text-xs text-gray-500 uppercase">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}
