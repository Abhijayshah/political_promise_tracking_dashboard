import './App.css';
import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Dashboard from './pages/Dashboard.jsx';
import Ministers from './pages/Ministers.jsx';
import Promises from './pages/Promises.jsx';
import News from './pages/News.jsx';
import Layout from './components/Layout.jsx';
import MinisterDetail from './pages/MinisterDetail.jsx';
import Admin from './pages/Admin.jsx';
import Privacy from './pages/Privacy.jsx';
import Auth from './pages/Auth.jsx';
import PrivateRoute from './components/PrivateRoute.jsx';
import AdminQueries from './pages/AdminQueries.jsx';
import MyQueries from './pages/MyQueries.jsx';

export default function App() {
  useEffect(() => {
    AOS.init({ duration: 600, once: true, offset: 80 });
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Layout showHero><Dashboard /></Layout>} />
      <Route path="/ministers" element={<Layout><Ministers /></Layout>} />
      <Route path="/ministers/:id" element={<Layout><MinisterDetail /></Layout>} />
      <Route path="/promises" element={<Layout><Promises /></Layout>} />
      <Route path="/news" element={<Layout><News /></Layout>} />
      <Route path="/auth" element={<Layout><Auth /></Layout>} />
      <Route path="/admin" element={<PrivateRoute role="admin"><Layout><Admin /></Layout></PrivateRoute>} />
      <Route path="/admin/queries" element={<PrivateRoute role="admin"><Layout><AdminQueries /></Layout></PrivateRoute>} />
      <Route path="/my/queries" element={<PrivateRoute role={null}><Layout><MyQueries /></Layout></PrivateRoute>} />
      <Route path="/privacy" element={<Layout><Privacy /></Layout>} />
    </Routes>
  );
}
