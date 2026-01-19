import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Services from "./pages/Services";
import AI from "./pages/AI";
import Contact from "./pages/Contact";

// Optional service sub-pages 
import WebDev from "./pages/services/WebDev";
import UIUX from "./pages/services/UIUX";
import AIService from "./pages/services/AIService";
import GraphicDesign from "./pages/services/GraphicDesign";


function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-darkbg text-white font-body">

        <Navbar />

        {/* Main Content */}
        <main className="flex-grow pt-20">
          <Routes>
            {/* Core Pages */}
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/ai" element={<AI />} />
            <Route path="/contact" element={<Contact />}/>

            <Route path="/services/web" element={<WebDev />} />
            <Route path="/services/uiux" element={<UIUX />} />
            <Route path="/services/ai" element={<AIService />} />
            <Route path="/services/graphic" element={<GraphicDesign />} /> 

            {/* Fallback (optional later) */}
            {/* <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

      </div>
    </Router>
  );
}

export default App;