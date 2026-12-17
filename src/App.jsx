import { Routes, Route } from "react-router-dom";
import Dashboard from "./admin/Dashboard";
import Wallet from "./customer/Wallet";
import Settings from "./customer/Settings";
import Home from "./component/Home";
import LoginForm from "./component/LoginForm";
import Workerd from "./worker/Workerd";
import Customerd from "./customer/CustomerDashboard";
import Servicepro from "./customer/Servicepro";
import SignUpForm from "./component/SignUpForm";
import Services from "./customer/Services";
import ServiceProviderProfile from "./serviceProvider/ServiceProviderProfile";
import ServiceProviderDashboard from "./serviceProvider/ServiceProviderDashboard";
import MainContent from "./serviceProvider/MainContent";
import SpDashboardChart from "./serviceProvider/SpDashboardChart";
import AddService from "./serviceProvider/AddService";
import ServiceProviderRequests from "./admin/ServiceProviderRequests";
import UploadFile from "./component/UploadFile";
import HelpCenter from "./component/HelpCenter";
import SafetyGuidelines from "./component/SafetyGuidelines";
import Terms from "./component/Terms";
import Privacy from "./component/Privacy";
import CustomerDashboard from "./customer/CustomerDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/loginform" element={<LoginForm />} />
      <Route path="/addservice" element={<AddService />} />
      <Route path="/serviceproviderrequests" element={<ServiceProviderRequests />} />
      <Route path="/uploadfile" element={<UploadFile />} />
      <Route path="/maincontent" element={<MainContent />} />
      <Route path="/spdashboardchart" element={<SpDashboardChart />} />
      <Route path="/serviceproviderdashboard" element={<ServiceProviderDashboard />} />
      <Route path="/serviceproviderprofile" element={<ServiceProviderProfile />} />
      <Route path="/servicepro" element={<Servicepro />} />
      <Route path="/services" element={<Services />} />
      <Route path="/workerd" element={<Workerd />} />
      <Route path="/customerd" element={<Customerd />} />
      <Route path="/signupform" element={<SignUpForm />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/wallet" element={<Wallet />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/help" element={<HelpCenter />} />
      <Route path="/safety" element={<SafetyGuidelines />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/customer" element={<CustomerDashboard />} />
      
    </Routes>
  );
}

export default App;
