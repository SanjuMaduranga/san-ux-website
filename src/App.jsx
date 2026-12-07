import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import AI from "./pages/AI";
import Contact from "./pages/Contact";
import Applications from "./pages/Applications";
import WebDev from "./pages/services/WebDev";
import UIUX from "./pages/services/UIUX";
import AIService from "./pages/services/AIService";
import GraphicDesign from "./pages/services/GraphicDesign";
import ApplicationPage from "./pages/ApplicationPage";

export default function App() {
  return <Router><div className="flex min-h-screen flex-col bg-darkbg font-body text-white"><Navbar/><main className="flex-grow pt-[76px]"><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/services" element={<Services/>}/>
    <Route path="/applications" element={<Applications/>}/>
    <Route path="/applications/:slug" element={<ApplicationPage />}/>
    <Route path="/ai" element={<AI/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="/services/web" element={<WebDev/>}/>
    <Route path="/services/uiux" element={<UIUX/>}/>
    <Route path="/services/ai" element={<AIService/>}/>
    <Route path="/services/graphic" element={<GraphicDesign/>}/>
    <Route path="*" element={<div className="mx-auto max-w-3xl px-6 py-32 text-center"><h1 className="text-4xl font-bold">Page not found</h1><p className="mt-4 text-slate-400">The page you are looking for does not exist.</p><a className="mt-7 inline-block text-blue-300" href="/">Return home</a></div>}/>
  </Routes></main><Footer/></div></Router>;
}
