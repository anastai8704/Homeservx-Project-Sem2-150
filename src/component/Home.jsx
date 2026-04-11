

import Footer from "./Footer";
import Header from "./Header";
import Services from "../customer/Services";
import MainBanner from "./MainBanner";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/loginform");
    }
  }, []);

  return (
    <>
      <Header/>
      <MainBanner/>
      <Services />
      <Footer />

    </>
  );
}

export default Home;