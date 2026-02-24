import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { Home } from './pages/Home';
import { ForBrands } from './pages/ForBrands';
import { ForPublishers } from './pages/ForPublishers';
import { Standards } from './pages/Standards';
import { Contact } from './pages/Contact';
import './App.css';

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="for-brands" element={<ForBrands />} />
          <Route path="for-publishers" element={<ForPublishers />} />
          <Route path="standards" element={<Standards />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
