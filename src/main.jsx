import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import About from './pages/About.jsx';
import Users from './pages/Users.jsx';
import UserDetails from './pages/UserDetails.jsx';

const router = createBrowserRouter([
    { path: '/', element: <App /> },
    { path: '/about', element: <About /> },
    {
        path: '/users',
        element: <Users />,
        children: [{ path: ':id', element: <UserDetails /> }],
    },
]);

createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />,
);
