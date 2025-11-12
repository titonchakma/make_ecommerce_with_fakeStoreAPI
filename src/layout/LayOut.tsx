import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const LayOut = () => {
  return (
    <>
    <NavBar></NavBar>
    <div className="pt-[100px] min-h-screen"><Outlet /></div>
    <Footer></Footer>

    </>
  )
}

export default LayOut