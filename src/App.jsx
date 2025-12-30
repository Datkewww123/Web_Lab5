// import UserProfile from "./components/UserProfile";
// import Cart from "./components/Cart";

// function App() {
//   return (
//     <div>
//       <h1>React State Management Lab</h1>
//         <h2>Exercise 1.1 - User Profile</h2>
//       <UserProfile />
//       <hr />
//       <Cart />
//     </div>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { lazy, Suspense } from "react";
import "./App.css";

import UserProfile from "./components/UserProfile";
import Dashboard from "./components/Dashboard";
import LoadingSpinner from "./components/LoadingSpinner";

const AdminPanel = lazy(() => import("./pages/AdminPanel"));
const TabsDemo = lazy(() => import("./pages/TabsDemo"));

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        {/* Thanh điều hướng đẹp hơn */}
        <nav className="navbar">
          <div className="logo">React Lab</div>
          <div className="nav-links">
            <NavLink to="/" className={({isActive}) => isActive ? "active-link" : ""}>Bài 1</NavLink>
            <NavLink to="/dashboard" className={({isActive}) => isActive ? "active-link" : ""}>Bài 2</NavLink>
            <NavLink to="/admin" className={({isActive}) => isActive ? "active-link" : ""}>Admin</NavLink>
            <NavLink to="/tabs" className={({isActive}) => isActive ? "active-link" : ""}>Tabs</NavLink>
          </div>
        </nav>

        {/* Khu vực hiển thị nội dung - Mỗi bài sẽ nằm trong 'card' này */}
        <div className="content-area">
          <Suspense fallback={<LoadingSpinner />}>
            <div className="main-card">
              <Routes>
                <Route path="/" element={<UserProfile />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/admin" element={<AdminPanel />} />
                <Route path="/tabs" element={<TabsDemo />} />
              </Routes>
            </div>
          </Suspense>
        </div>
      </div>
    </BrowserRouter>
  );
}

