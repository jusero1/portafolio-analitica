import { useEffect } from "react";
import { Navigate, Outlet, Route, Routes, useParams } from "react-router-dom";

import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import { SUPPORTED_LANGS, detectLang, useI18n } from "./i18n/index.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";

/** Layout for a valid /:lang route: syncs language and frames the page. */
function LangLayout() {
  const { lang } = useParams();
  const { setLang } = useI18n();

  useEffect(() => {
    if (SUPPORTED_LANGS.includes(lang)) {
      setLang(lang);
      document.documentElement.lang = lang;
    }
  }, [lang, setLang]);

  if (!SUPPORTED_LANGS.includes(lang)) {
    return <Navigate to={`/${detectLang()}`} replace />;
  }

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Root redirects to the saved or browser-detected language. */}
      <Route path="/" element={<Navigate to={`/${detectLang()}`} replace />} />
      <Route path="/:lang" element={<LangLayout />}>
        <Route index element={<Home />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
