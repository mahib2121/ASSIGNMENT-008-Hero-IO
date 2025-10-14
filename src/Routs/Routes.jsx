import React, { Component } from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root';
import ErrorPage from '../Pages/ErrorPage';
import Home from '../Pages/Home';
import AllApps from '../Pages/AllApps';
import AppDetails from '../Pages/AppDetails';
import InstallList from '../Pages/InstallList';
import Registor from '../Pages/Registor';
import LoginPage from '../Pages/LoginPage';


export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                loader: () => fetch('/appData.json'),
                path: "/",
                Component: Home
            },
            {
                loader: () => fetch('/appData.json'),
                path: "/Allapps",
                Component: AllApps
            },
            {
                loader: () => fetch('/appData.json'),
                path: "/AppDetails/:id",
                Component: AppDetails
            },
            {
                loader: () => fetch('/appData.json'),
                path: '/installation',
                Component: InstallList

            },
            {
                path: "/register",
                Component: Registor
            },
            {
                path: "/login",
                Component: LoginPage
            }

        ]
    },
]);
