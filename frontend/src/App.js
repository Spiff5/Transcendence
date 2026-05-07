import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { NotificationProvider } from "./components/Notifications";
import Layout from "./components/Layout/Layout";
import LayoutPublic from "./components/Layout/LayoutPublic";
import Home from "./pages/Home";
import Discover from "./pages/Discover";
import Profile from "./pages/Profile";
import Authentification from "./pages/Authentification";
import ResearchPage from './pages/Research';
import Tos from './pages/Tos';
import Privacy from './pages/Privacy';
import Edit from './pages/Edit';
import Status from './pages/Status';

import { AuthProvider } from "./context/AuthContext";

const router = createBrowserRouter([
  // Layout sans header
  {
    path: "/",
    element: <LayoutPublic />,
    children: [
      {
        index: true,
        element: <Home />
      },
    ]
  },

  //Layout avec header
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "authentification",
        element: <Authentification />
      },
      {
        path: "discover",
        element: <Discover />
      },
      {
        path: "profile",
        element: <Profile />
      },
      {
        path: "profile/:id",
        element: <Profile />
      },
      {
        path: "research",
        element: <ResearchPage />
      },
      {
        path: "tos",
        element: <Tos />
      },
      {
        path: "privacy",
        element: <Privacy />
      },
      {
        path: "edit",
        element: <Edit />
      },
      {
        path: "status",
        element: <Status />
      }
    ]
  }
]);

export default function App() {
  return (
    <AuthProvider>
        <NotificationProvider>
            <RouterProvider router={router} />
        </NotificationProvider>
    </AuthProvider>
  );
}
