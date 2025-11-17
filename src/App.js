import { BrowserRouter,Route, Routes } from "react-router-dom";
import './App.css';
import Home from "./views/Home";
import './assets/css/bootstrap.min.css'
import './assets/css/style.css'
import './assets/lib/animate/animate.min.css'
import './assets/lib/owlcarousel/assets/owl.carousel.min.css'
import './assets/lib/tempusdominus/css/tempusdominus-bootstrap-4.min.css'
import Service from "./views/Service";
import ManageIt from "./views/Manage-it";
import BuyTech from "./views/BuyTech";
import Contactus from "./views/ContactUs";
import PageNotFound from "./components/404";

function App() {
  return (
    <div className="App">
       <BrowserRouter>
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<PageNotFound />} />
        <Route path="/services" element={<Service />} />
        <Route path="/managed-it" element={<ManageIt />} />
        <Route path="/buy-tech" element={<BuyTech />} />
        <Route path="/contact" element={<Contactus />} />
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
