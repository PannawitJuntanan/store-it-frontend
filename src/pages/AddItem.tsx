/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { ArrowLeft, Save, Tag, Monitor, Hash, MapPin } from "lucide-react";

export default function AddItem() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    rfidTag: "",
    serialNo: "",
    name: "",
    location: "WAREHOUSE",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/items", formData);
      alert("ลงทะเบียนอุปกรณ์สำเร็จ!");
      navigate("/items"); // เมื่อเสร็จแล้วกลับไปหน้ารายการ
    } catch (err: any) {
      alert(err.response?.data || "เกิดข้อผิดพลาดในการบันทึก");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-2 max-w-2xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 mb-6 hover:text-gray-800"
      >
        <ArrowLeft size={20} /> Back to Inventory
      </button>

      <div className="bg-white rounded-2xl shadow-sm border p-8">
        <h1 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Monitor className="text-blue-600" /> Register New Item
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Item Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Item Name
            </label>
            <div className="relative">
              <Monitor
                className="absolute left-3 top-2.5 text-gray-400"
                size={18}
              />
              <input
                required
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="e.g. Dell Latitude 7420"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* RFID Tag */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                RFID Tag ID
              </label>
              <div className="relative">
                <Tag
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={18}
                />
                <input
                  required
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Scan RFID Tag"
                  value={formData.rfidTag}
                  onChange={(e) =>
                    setFormData({ ...formData, rfidTag: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Serial No */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Serial Number
              </label>
              <div className="relative">
                <Hash
                  className="absolute left-3 top-2.5 text-gray-400"
                  size={18}
                />
                <input
                  required
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="e.g. SN-123456"
                  value={formData.serialNo}
                  onChange={(e) =>
                    setFormData({ ...formData, serialNo: e.target.value })
                  }
                />
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Default Location
            </label>
            <div className="relative">
              <MapPin
                className="absolute left-3 top-2.5 text-gray-400"
                size={18}
              />
              <select
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
              >
                <option value="WAREHOUSE">Warehouse</option>
                <option value="IT_ROOM">IT Room</option>
                <option value="OFFICE_FLOOR_1">Office Floor 1</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all ${
              loading
                ? "bg-gray-400"
                : "bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200"
            }`}
          >
            <Save size={20} /> {loading ? "Saving..." : "Save Item"}
          </button>
        </form>
      </div>
    </div>
  );
}
