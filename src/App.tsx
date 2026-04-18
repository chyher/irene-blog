import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Archive } from './pages/Archive';
import { Categories } from './pages/Categories';
import { Write } from './pages/Write';
import { SkillDetail } from './pages/SkillDetail';
import { NotFound } from './pages/NotFound';
import Travel from './pages/Travel';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/travel" element={<Travel />} />
          <Route path="/travel/:provinceId" element={<Travel />} />
          <Route path="/about" element={<About />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/write" element={<Write />} />
          <Route path="/skills/:skillId" element={<SkillDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};
