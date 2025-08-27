import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Layout from './Layout.jsx';
import Home from './Pages/Home.jsx';
import Contact from './Pages/Contact.jsx';
import Awards from './Pages/Awards.jsx';
import Testimonials from './Pages/Testimonials.jsx';
import Blog from './Pages/Blog.jsx';
import Project from './Pages/Project.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "Project", Component: Project },
      { path: "Awards", Component: Awards },
      { path: "Testimonials", Component: Testimonials },
      { path: "Blog", Component: Blog },
      { path: "Contact", Component: Contact },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
