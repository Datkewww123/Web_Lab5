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

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { lazy, Suspense } from "react";

import UserProfile from "./components/UserProfile";
import Dashboard from "./components/Dashboard";
import LoadingSpinner from "./components/LoadingSpinner";

const AdminPanel = lazy(() => import("./pages/AdminPanel"));
const TabsDemo = lazy(() => import("./pages/TabsDemo"));

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Bài 1</Link> |{" "}
        <Link to="/dashboard">Bài 2</Link> |{" "}
        <Link to="/admin">Admin</Link> |{" "}
        <Link to="/tabs">Tabs Demo </Link>   
      </nav>

      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<UserProfile />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/tabs" element={<TabsDemo />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

