import React from "react";
import App from "./App.tsx";
import "./index.scss";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { Login, Register } from "./components/Auth.tsx";
import { Home } from "./pages/Home.tsx";
import { Provider } from "react-redux";
import { store } from "./store/store.tsx";

//! Ленивая загрузка
const LazyObserver = React.lazy(() => import("./components/LazyObserver.tsx"));

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "",
                element: <Home />,
            },
            {
                path: "observer",
                element: <LazyObserver />,
            },
            {
                path: "/test",
                element: <div>Тест новый роутинг как в Angular</div>,
            },
        ],
    },
    {
        path: "/register",
        element: true ? <Navigate to="/" replace /> : <Register />,
    },
    {
        path: "/login",
        element: <Login />,
    },

    {
        path: "*",
        element: <Navigate to="/" replace />,
    },
]);

const root = createRoot(document.getElementById("root")!);
root.render(
    <Provider store={store}>
        <RouterProvider router={router} />
    </Provider>,
);
