import Layout from "./Layout.jsx";

import Home from "./Home";

import Nominate from "./Nominate";

import About from "./About";

import HowItWorks from "./HowItWorks";

import SmileWall from "./SmileWall";

import GetInvolved from "./GetInvolved";

import Contact from "./Contact";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Home: Home,
    
    Nominate: Nominate,
    
    About: About,
    
    HowItWorks: HowItWorks,
    
    SmileWall: SmileWall,
    
    GetInvolved: GetInvolved,
    
    Contact: Contact,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Home />} />
                
                
                <Route path="/Home" element={<Home />} />
                
                <Route path="/Nominate" element={<Nominate />} />
                
                <Route path="/About" element={<About />} />
                
                <Route path="/HowItWorks" element={<HowItWorks />} />
                
                <Route path="/SmileWall" element={<SmileWall />} />
                
                <Route path="/GetInvolved" element={<GetInvolved />} />
                
                <Route path="/Contact" element={<Contact />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}