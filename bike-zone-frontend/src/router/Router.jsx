import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import HomeLayout from "../layouts/HomeLayout.jsx";
import DashboardLayout from "../layouts/DashboardLayout.jsx";
import Login from "../pages/Login.jsx";
import Contact from "../pages/Contact.jsx";
import News from "../pages/News.jsx";
import Shop from "../pages/Shop.jsx";
import Home from "../pages/Home.jsx";
const router = createBrowserRouter([
  {
    path: "",
    element: <HomeLayout />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "login",
        element: <Login />,
      },
    ],
  },
  {
    path: "dashboard",
    element: <DashboardLayout />,
    children: [
      {
        path: "",
        element: <>Dashbord</>,
      },
      {
        path: "shop",
        element: <Shop />,
      },
      {
        path: "news",
        element: <News />,
      },
    ],
  },
]);
export { router };
