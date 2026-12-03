import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "../pages/Home.jsx";
import Catalog from "../pages/Catalog.jsx";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/catalogo"
                    element={<Catalog />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;