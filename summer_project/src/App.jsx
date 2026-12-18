import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/LoginPages/Login";
import Register from "./Pages/LoginPages/Register";
import Broadcast from "./Pages/Broadcasts/Broadcast";
import Customer from "./Pages/Customers/Customer";
import AddNewCustomer from "./Pages/Customers/AddNewCustomer";
import Template from "./Pages/Templates/Template";
import TemplateCreate from "./Pages/Templates/TemplateCreate";
import CustomerEdit from "./Pages/Customers/CustomerEdit";
import TestingGround from "./TestingGround";
import CtrBroadcast from "./Pages/Broadcasts/CtrBroadcast";
import Admin from "./Pages/Admin/Admin";
import UpdateTemplate from "./Pages/Templates/TemplateEdit";
import BCCContentDetail from "./Pages/Broadcasts/Content/BCContentDetail";
import Transection from "./Pages/Transection/Transection";
import ProtectedRoute from "./Components/ProtectedRoute";

function App() {
  return (
    <div>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* Protected routes */}
        <Route
          path="*"
          element={
            <ProtectedRoute>
              <Routes>
                <Route path="/" element={<Broadcast />} />
                <Route path="/DetailAndEditAdmin" element={<Navigate to="/Admin" replace />} />
                <Route path="/AdminEdit" element={<Navigate to="/Admin" replace />} />
                <Route path="/AddNewAdmin" element={<Navigate to="/Admin" replace />} />
                <Route path="/Admin" element={<Admin />} />
                <Route path="template/create" element={<TemplateCreate />} />
                <Route path="/template/edit/:TID" element={<UpdateTemplate />} />
                <Route path="/template" element={<Template />} />
                <Route path="test" element={<TestingGround />} />
                <Route path="create-broadcast" element={<CtrBroadcast />} />
                <Route path="create-broadcast/createtemplate/:TID" element={<BCCContentDetail />} />
                <Route path="customers" element={<Customer />} />
                <Route path="customer/edit/:CusID" element={<CustomerEdit />} />
                <Route path="customer/add" element={<AddNewCustomer />} />
                <Route path="transection" element={<Transection />} />
              </Routes>
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;