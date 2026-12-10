import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import Page from "./components/Page";

function App() {
  const [dark, setDark] = useState(true);
  const page = (lang, section) => (
    <Page key={lang} lang={lang} section={section} dark={dark} onTheme={() => setDark((d) => !d)} />
  );

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={page("id")} />
          <Route path="/n" element={page("ja")} />
          {/* Alamat lama tetap berfungsi */}
          <Route path="/resume" element={page("id", "tentang")} />
          <Route path="/resumen" element={page("ja", "tentang")} />
          <Route path="/portofolio" element={page("id", "proyek")} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
