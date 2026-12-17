import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './index.css';
import App from './App';
import NewDesignProject from './sections/NewDesignProject';
import ProjectPage from './sections/ProjectPage';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
  },
  {
    path: "/designProject",
    element: <NewDesignProject/>,
  },
  {
    path: "/projects/:projectId",
    element: <ProjectPage/>,
  },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
  

);
