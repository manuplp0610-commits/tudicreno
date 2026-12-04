import { createBrowserRouter } from "react-router-dom";

import Layout from "../layout/Layout";
import Home from "../pages/home/Home";
import About from "../pages/about/About";
import Services from "../pages/services/Services";
import Contact from "../pages/contact/Contact";
import Realisations from "../pages/realisations/Realisations";
import Devis from "../pages/devis/Devis";
import NotFound from "../pages/notFound/NotFound";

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
          path: "/realisations",
          element: <Realisations />,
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
          element: <NotFound />,
        },
      ],
    },
  ],
  {
    basename: "/tudicreno/",
  },
);
export default router;
