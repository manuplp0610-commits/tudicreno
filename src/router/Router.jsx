import { createBrowserRouter } from "react-router-dom";

import Layout from "../layout/Layout";
import Home from "../pages/home/Home";
import About from "../pages/about/About";
import Services from "../pages/services/Services";
import Contact from "../pages/contact/Contact";
import Devis from "../pages/devis/Devis";
import NoFound from "../pages/noFound/NoFound";

const router = createBrowserRouter(
  [
    {
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/services",
          element: <Services />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
        {
          path: "/devis",
          element: <Devis />,
        },
        {
          path: "*",
          element: <NoFound />,
        },
      ],
    },
  ],
  {
    basename: "/tudicreno/",
  },
);
export default router;
