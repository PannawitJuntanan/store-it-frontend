import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout"; // Import Layout ที่เพิ่งสร้าง
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ItemsList from "./pages/ItemsList";
import AddItem from "./pages/AddItem"; // (ถ้ามี)
import ItemDetail from "./pages/ItemDetail";
import TransactionsList from "./pages/TransactionsList";
import RequestItem from "./pages/RequestItem";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* หน้า Login (อยู่นอก Layout) */}
        <Route path="/" element={<Login />} />

        {/* หน้าที่ต้องมีเมนู (อยู่ภายใน Layout) */}
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/items" element={<ItemsList />} />
          <Route path="/items/add" element={<AddItem />} />
          <Route path="/items/:rfid" element={<ItemDetail />} />
          <Route path="/request" element={<RequestItem />} />
          <Route path="/transactions" element={<TransactionsList />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
