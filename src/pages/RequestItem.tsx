/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/axios";
import { ArrowLeft, Send, FileText, Tag, HelpCircle } from "lucide-react";

export default function RequestItem() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams(); // ไว้ดึงค่า ?rfid=... จาก URL

  const rfidFromUrl = searchParams.get("rfid");
  const isPreFilled = !!rfidFromUrl; // ถ้ามี = true, ไม่มี = false

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    rfidTag: "",
    type: "OUT_BORROW", // Default เป็นยืม
    purpose: "",
  });

  // เมื่อหน้าเว็บโหลด ให้ดึงค่า rfid จาก URL มาใส่ฟอร์มรอไว้เลย
  useEffect(() => {
    // const rfidFromUrl = searchParams.get("rfid");
    if (rfidFromUrl) {
      setFormData((prev) => ({ ...prev, rfidTag: rfidFromUrl }));
    }
  }, [rfidFromUrl, searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/transactions/request", formData);
      alert("ส่งคำขอสำเร็จ! กรุณารอ IT อนุมัติ");
      navigate("/transactions"); // ส่งเสร็จไปดูประวัติ
    } catch (err: any) {
      alert(
        err.response?.data?.message ||
          "เกิดข้อผิดพลาด: อุปกรณ์อาจไม่ว่างหรือระบบมีปัญหา",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 mb-6 hover:text-gray-800"
      >
        <ArrowLeft size={20} /> Cancel
      </button>

      <div className="bg-white rounded-2xl shadow-sm border p-8">
        <div className="flex items-center gap-3 mb-6 pb-4 border-b">
          <div className="bg-blue-100 p-3 rounded-full text-blue-600">
            <FileText size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Request Item</h1>
            <p className="text-gray-500 text-sm">Create a new borrow request</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1. RFID (Read Only หรือแก้ไขได้ตามใจชอบ) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Target Item (RFID)
            </label>
            <div className="relative">
              <Tag
                className="absolute left-3 top-2.5 text-gray-400"
                size={18}
              />
              <input
                required
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${
                  isPreFilled
                    ? "bg-gray-100 text-gray-500 cursor-not-allowed" // ถ้ามีค่ามา -> สีเทา ห้ามแก้
                    : "bg-white text-gray-800" // ถ้าไม่มี -> สีขาว พิมพ์ได้
                }`}
                placeholder="Type or Scan RFID Tag..."
                value={formData.rfidTag}
                onChange={(e) =>
                  setFormData({ ...formData, rfidTag: e.target.value })
                }
                readOnly={isPreFilled} // ล็อคเฉพาะตอนที่มีค่าส่งมา
              />
            </div>
            {/* เพิ่มคำอธิบายเล็กน้อย */}
            {!isPreFilled && (
              <p className="text-xs text-gray-500 mt-1">
                * You can use a USB RFID Reader to scan directly into this box.
              </p>
            )}
          </div>
          {/* 2. Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Request Type
            </label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
            >
              <option value="OUT_BORROW">Borrow (ยืมใช้งาน)</option>
              <option value="OUT_TRANSFER">Transfer (ย้ายสถานที่)</option>
              <option value="OUT_REPAIR">Repair (ส่งซ่อม)</option>
            </select>
          </div>

          {/* 3. Purpose */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Purpose / Reason
            </label>
            <div className="relative">
              <HelpCircle
                className="absolute left-3 top-3 text-gray-400"
                size={18}
              />
              <textarea
                required
                rows={3}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                placeholder="Ex. Using for on-site meeting at BKK branch..."
                value={formData.purpose}
                onChange={(e) =>
                  setFormData({ ...formData, purpose: e.target.value })
                }
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all ${
              loading
                ? "bg-gray-400"
                : "bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200"
            }`}
          >
            <Send size={18} /> {loading ? "Sending..." : "Submit Request"}
          </button>
        </form>
      </div>
    </div>
  );
}
