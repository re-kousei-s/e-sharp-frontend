import { createBrowserRouter } from 'react-router'
import RootLayout from '../layouts/RootLayout'
import DashboardPage from '../pages/DashboardPage'
import HomePage from '../pages/HomePage'
import LoginPage from '../pages/LoginPage'
import TestRPage from '../pages/TestRPage'
import TestHPage from '../pages/TestHPage'
import EventCreatePage from "../pages/EventCreatePage";
import CongestionSettingPage from "../pages/CongestionSettingPage";
import DeviceListPage from "../pages/DeviceListPage";

// アプリ全体のルート定義
// ページを追加するときは children に { path: 'xxx', element: <XxxPage /> } を追加する
// TODO: ログイン有無による遷移制御(ゲストが見る画面は除外・画面毎に権限制御がいいのではないか)
export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "login", element: <LoginPage /> },
      { path: "events/:eventId/dashboard", element: <DashboardPage /> },

      { path: "test-r", element: <TestRPage /> },
      { path: "test-h", element: <TestHPage /> },
      { path: "event/create", element: <EventCreatePage /> },
      { path: "event/congestion", element: <CongestionSettingPage /> },
      { path: "event/devices", element: <DeviceListPage /> },
    ],
  },
]);
