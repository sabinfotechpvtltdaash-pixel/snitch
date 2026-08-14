import { useEffect, useState } from "react";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Collections from "./pages/Collections";
import Fabrics from "./pages/Fabrics";
import Lookbook from "./pages/Lookbook";
import Retailers from "./pages/Retailers";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function getCurrentPath() {
  return window.location.pathname.replace(/\/+$/, "") || "/";
}

export default function App() {
  const [pathname, setPathname] = useState(getCurrentPath);

  useEffect(() => {
    function handlePopState() {
      setPathname(getCurrentPath());
    }

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const pages = {
    "/": <Home />,
    "/about": <About />,
    "/collections": <Collections />,
    "/fabrics": <Fabrics />,
    "/lookbook": <Lookbook />,
    "/retailers": <Retailers />,
    "/contact": <Contact />,
  };

  const page = pages[pathname] || <NotFound />;

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header />
      {page}
      <Footer />
    </div>
  );
}