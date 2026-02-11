/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import api from "../api/axios";
import { Check, X, Clock, CheckCircle, XCircle } from "lucide-react";

// สร้าง Interface เพื่อให้ Type ชัดเจน
interface Transaction {
  id: string;
  item: { name: string; rfidTag: string };
  requester: { fullName: string };
  type: string;
  status: string;
  purpose: string;
  createdAt: string;
}

export default function TransactionsList() {
  const [txs, setTxs] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState("ALL"); // ALL, PENDING, HISTORY

  // โหลดข้อมูล
  const fetchTransactions = async () => {
    try {
      const res = await api.get("/transactions");
      setTxs(res.data);
    } catch (err) {
      console.error("Error fetching transactions:", err);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTransactions();
  }, []);

  // ฟังก์ชันสำหรับ Admin กดอนุมัติ/ปฏิเสธ
  const handleApprove = async (id: string, isApproved: boolean) => {
    if (!confirm(`ยืนยันการ ${isApproved ? "อนุมัติ" : "ปฏิเสธ"} รายการนี้?`))
      return;

    try {
      await api.post(`/transactions/approve/${id}`, { isApproved });
      alert(isApproved ? "อนุมัติเรียบร้อย" : "ปฏิเสธรายการแล้ว");
      fetchTransactions(); // โหลดข้อมูลใหม่เพื่อให้สถานะเปลี่ยนทันที
    } catch (err: any) {
      alert(err.response?.data?.message || "เกิดข้อผิดพลาด");
    }
  };

  // กรองข้อมูลตาม Tab ที่เลือก
  const filteredTxs = txs.filter((t) => {
    if (filter === "PENDING") return t.status === "PENDING";
    if (filter === "HISTORY") return t.status !== "PENDING";
    return true;
  });

  return (
    <div className="p-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Transaction Management
          </h1>
          <p className="text-gray-500 text-sm">
            Approve requests and view history
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex bg-white p-1 rounded-lg border shadow-sm">
          <button
            onClick={() => setFilter("ALL")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${filter === "ALL" ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-50"}`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("PENDING")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${filter === "PENDING" ? "bg-orange-100 text-orange-700" : "text-gray-600 hover:bg-gray-50"}`}
          >
            <Clock size={16} /> Pending
          </button>
          <button
            onClick={() => setFilter("HISTORY")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${filter === "HISTORY" ? "bg-gray-100 text-gray-700" : "text-gray-600 hover:bg-gray-50"}`}
          >
            History
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b text-gray-600 text-sm uppercase tracking-wider">
              <tr>
                <th className="p-4">Date</th>
                <th className="p-4">Requester</th>
                <th className="p-4">Item Details</th>
                <th className="p-4">Purpose</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTxs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-gray-400">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                filteredTxs.map((tx) => (
                  <tr
                    key={tx.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {/* Date */}
                    <td className="p-4 text-sm text-gray-600">
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-900">
                          {new Date(tx.createdAt).toLocaleDateString()}
                        </span>
                        <span className="text-xs">
                          {new Date(tx.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    </td>

                    {/* Requester */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">
                          {tx.requester?.fullName?.charAt(0) || "U"}
                        </div>
                        <span className="font-medium text-gray-700">
                          {tx.requester?.fullName || "Unknown"}
                        </span>
                      </div>
                    </td>

                    {/* Item */}
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-gray-800">
                          {tx.item?.name}
                        </p>
                        <p className="text-xs font-mono text-gray-400">
                          {tx.item?.rfidTag}
                        </p>
                      </div>
                    </td>

                    {/* Purpose */}
                    <td className="p-4 text-sm text-gray-600 max-w-xs truncate">
                      {tx.purpose || "-"}
                    </td>

                    {/* Status Badge */}
                    <td className="p-4">
                      <StatusBadge status={tx.status} />
                    </td>

                    {/* Actions (Approve/Reject) */}
                    <td className="p-4">
                      {tx.status === "PENDING" ? (
                        <div className="flex justify-center gap-2">
                          <button
                            onClick={() => handleApprove(tx.id, true)}
                            className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                            title="Approve"
                          >
                            <Check size={18} />
                          </button>
                          <button
                            onClick={() => handleApprove(tx.id, false)}
                            className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                            title="Reject"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      ) : (
                        <div className="text-center text-gray-400 text-sm">
                          -
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Component ย่อยสำหรับแสดง Badge สีสวยๆ
function StatusBadge({ status }: { status: string }) {
  const styles: any = {
    PENDING: "bg-orange-100 text-orange-700 border-orange-200",
    APPROVED: "bg-blue-100 text-blue-700 border-blue-200",
    REJECTED: "bg-red-100 text-red-700 border-red-200",
    COMPLETED: "bg-green-100 text-green-700 border-green-200",
  };

  const icons: any = {
    PENDING: <Clock size={12} />,
    APPROVED: <CheckCircle size={12} />,
    REJECTED: <XCircle size={12} />,
    COMPLETED: <CheckCircle size={12} />,
  };

  return (
    <span
      className={`px-2.5 py-1 rounded-full text-xs font-medium border flex items-center gap-1 w-fit ${styles[status] || "bg-gray-100 text-gray-700"}`}
    >
      {icons[status]} {status}
    </span>
  );
}
