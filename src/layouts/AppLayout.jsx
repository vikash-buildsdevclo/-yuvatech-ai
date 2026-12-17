import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import ToastContainer from '../components/Toast/Toast';

export default function AppLayout() {
  return (
    <div className="app-layout">
      <Navbar />
      <div className="app-main-wrapper">
        <main className="app-content">
          <Outlet />
        </main>
        <Footer />
      </div>
      <ToastContainer />
    </div>
  );
}
