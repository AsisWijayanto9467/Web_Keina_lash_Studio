import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Promotion from "../pages/Promotion";
import Branch from "../pages/Branch";
import HairTreatment from "../pages/Treatments/HairTreatment";
import EyelashTreatment from "../pages/Treatments/EyelashTreatment";
import NailsTreatment from "../pages/Treatments/NailsTreatment";
import ServiceDetail from "../components/Treatment/ServiceDetail";
import Branch1 from "../pages/Branch/Branch1";
import Branch2 from "../pages/Branch/Branch2";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/treatment/hair" element={<HairTreatment />} />
            <Route path="/treatment/eyelash" element={<EyelashTreatment />} />
            <Route path="/treatment/nails" element={<NailsTreatment />} />
            <Route path="/treatment/detail/:type/:id" element={<ServiceDetail />} />
            <Route path="/promosi" element={<Promotion />} />
            <Route path="/cabang/menteng" element={<Branch1 />} />
            <Route path="/cabang/senopati" element={<Branch2 />} />
        </Routes>
    );
}

export default AppRoutes;