import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Layouts/Layout';
import Home from './pages/Home';
import Orders from './pages/Orders';
import Products from './pages/Products';
import Sizes from './pages/Sizes';
import Colors from './pages/Colors';
import Users from './pages/Users';
import Newsletters from './pages/Newsletters';
import Categories from './pages/Categories';
import Brands from './pages/Brands';
import Promotions from './pages/Promotions';
import Tags from './pages/Tags';
import Banners from './pages/Banners';

const router = createBrowserRouter([
  {
    Component: App, // root layout route
    children: [
      {
        path: '/',
        Component: Layout,
        children: [
          {
            path: "/",
            Component: Home,
          },{
            path: "/banners",
            Component: Banners,
          },{
            path: "/orders",
            Component: Orders,
          },{
            path: "/products/products",
            Component: Products,
          },{
            path: "/products/sizes",
            Component: Sizes,
          },{
            path: "/products/colors",
            Component: Colors,
          },{
            path: "/users",
            Component: Users,
          },{
            path: "/categories",
            Component: Categories,
          },{
            path: "/brands",
            Component: Brands,
          },{
            path: "/promotions",
            Component: Promotions,
          },{
            path: "/tags",
            Component: Tags,
          }
          ,{
            path: "/newsletters",
            Component: Newsletters,
          }
      ]
      }
    ],
  },
]);
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
); 
