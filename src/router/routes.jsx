import { createBrowserRouter } from "react-router-dom"; 
import Home from "../pages/Home";
import Tabata from "../pages/Tabata";
import Taberna from "../pages/taberna";
import Cereal from "../pages/ceralkiller";

const router = createBrowserRouter([
    {path: "/", element: <Home />},
    {path: "/tabata", element: <Tabata />},
    {path: "/taberna", element: <Taberna />},
    {path: "/cereal", element: <Cereal />},
])

export default router;
