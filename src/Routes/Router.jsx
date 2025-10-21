import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import MyProfile from "../Pages/MyProfile";
import AuthLayout from "../Layouts/AuthLayout";
import SignUp from "../Pages/SignUp";
import Login from "../Pages/Login";

export const router = createBrowserRouter([
    { 
        path: '/',
        Component: HomeLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/profile',
                Component: MyProfile

            },
            {
                path: '/signup',
                Component: SignUp
            },
            {
                path: '/login',
                Component: Login
            }
        ]

    },
    {
        path: '/auth',
        Component: AuthLayout,
        children: [
            
        ]

    },
    {

    }
])