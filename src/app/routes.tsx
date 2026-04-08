import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Services } from "./pages/Services";
import { ServiceDetail } from "./pages/ServiceDetail";
import { Appointment } from "./pages/Appointment";
import { Contact } from "./pages/Contact";
import { Testimonials } from "./pages/Testimonials";
import { FAQ } from "./pages/FAQ";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "services", Component: Services },
      { path: "services/:serviceId", Component: ServiceDetail },
      { path: "appointment", Component: Appointment },
      { path: "contact", Component: Contact },
      { path: "testimonials", Component: Testimonials },
      { path: "faq", Component: FAQ },
      { path: "*", Component: NotFound },
    ],
  },
]);
