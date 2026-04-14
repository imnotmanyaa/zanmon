import { createBrowserRouter, Outlet } from "react-router";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import Updates from "./pages/Updates";
import Catalog from "./pages/Catalog";
import LawDetail from "./pages/LawDetail";
import Profile from "./pages/Profile";

import { useTranslation } from 'react-i18next';

const NotFound = () => {
  const { t } = useTranslation();
  return <div className="p-12 text-center text-slate-500">{t('common.not_found')}</div>;
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Layout>
        <Outlet />
      </Layout>
    ),
    children: [
      { index: true, Component: Home },
      { path: "updates", Component: Updates },
      { path: "catalog", Component: Catalog },
      { path: "law/:id", Component: LawDetail },
      { path: "profile", Component: Profile },
      { path: "*", Component: NotFound },
    ],
  },
]);
