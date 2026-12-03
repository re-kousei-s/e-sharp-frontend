import { createBrowserRouter } from 'react-router'
import RootLayout from '../layouts/RootLayout'
import HomePage from '../pages/HomePage'
import TestRPage from '../pages/TestRPage'
import TestHPage from '../pages/TestHPage'
import EventCreatePage from "../pages/EventCreatePage";

// アプリ全体のルート定義
// ページを追加するときは children に { path: 'xxx', element: <XxxPage /> } を追加する
export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },

      { path: "test-r", element: <TestRPage /> },
      { path: "test-h", element: <TestHPage /> },
      { path: "event/create", element: <EventCreatePage /> },
    ],
  },
]);
