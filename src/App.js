import React, { } from 'react';
import { Outlet } from 'react-router-dom';
import { ReactRouterAppProvider } from '@toolpad/core/react-router';

import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import GradingIcon from '@mui/icons-material/Grading';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import FormatSizeIcon from '@mui/icons-material/FormatSize';
import ColorLensIcon from '@mui/icons-material/ColorLens';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import CategoryIcon from '@mui/icons-material/Category';
import BrandingWatermarkIcon from '@mui/icons-material/BrandingWatermark';
import PercentIcon from '@mui/icons-material/Percent';
import StyleIcon from '@mui/icons-material/Style';
import ImageIcon from '@mui/icons-material/Image';
const NAVIGATION = [
  {
    kind: 'header',
    title: 'Main items',
  },
  {
    segment: '',
    title: 'Home',
    icon: <HomeOutlinedIcon />,
    link: '/',
  },
  {
    segment: 'banners',
    title: 'Banners',
    icon: <ImageIcon />,
    link: '/banners',
  },
  {
    segment: 'orders',
    title: 'Orders',
    icon: <GradingIcon />,
    link: '/orders',
  },
  {
    segment: 'products',
    title: 'Products',
    icon: <CategoryOutlinedIcon />,
    children: [
      {
        segment: 'products',
        title: 'Products',
        icon: <CategoryOutlinedIcon />,
      },
      {
        segment: 'sizes',
        title: 'Sizes',
        icon: <FormatSizeIcon />,
      },
      {
        segment: 'colors',
        title: 'Colors',
        icon: <ColorLensIcon />,
      }
    ],
  },
  {
    segment: 'users',
    title: 'Users',
    icon: <AccountCircleIcon />,
    link: '/users',
  },
  {
    segment: 'categories',
    title: 'Categories',
    icon: <CategoryIcon />,
    link: '/categories',
  },
  {
    segment: 'brands',
    title: 'Brands',
    icon: <BrandingWatermarkIcon />,
    link: '/brands',
  },
  {
    segment: 'promotions',
    title: 'Promotions',
    icon: <PercentIcon />,
    link: '/promotions',
  },
  {
    segment: 'tags',
    title: 'Tags',
    icon: <StyleIcon />,
    link: '/tags',
  },
  {
    segment: 'newsletters',
    title: 'Newsletters',
    icon: <AccountCircleIcon />,
    link: '/newsletters',
  }
];

function App() {
  return (
    <>
     <ReactRouterAppProvider navigation={NAVIGATION} branding={{ title: 'Ecommerce youtube dashboard' }}>
          <Outlet />
        </ReactRouterAppProvider>
    </>
  );
}

export default App;
