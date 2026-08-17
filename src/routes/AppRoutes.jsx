import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Treatment from "../pages/Treatment";
import Promotion from "../pages/Promotion";
import Branch from "../pages/Branch";

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/treatment" element={<Treatment />} />
            <Route path="/promosi" element={<Promotion />} />
            <Route path="/cabang" element={<Branch />} />
        </Routes>
    );
}

export default AppRoutes;
