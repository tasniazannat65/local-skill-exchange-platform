import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import MyProfile from "../Pages/MyProfile";
import AuthLayout from "../Layouts/AuthLayout";
import SignUp from "../Pages/SignUp";
import Login from "../Pages/Login";
import AllSkills from "../Pages/AllSkills";
import SkillDetails from "../Pages/SkillDetails";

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
            
        ]

    },
    {
        path: '/skills',
        Component: AllSkills,
        loader: ()=>fetch('/skills.json').then(res=>res.json())

    },
    {
        path: '/skills-details/:id',
        element: <SkillDetails/>,
        loader: ()=> fetch('/skills.json').then(res=>res.json())
    },
    

    {
        path: '/auth',
        Component: AuthLayout,
        children: [
            {
                path: '/auth/signup',
                Component: SignUp
            },
            {
                path: '/auth/login',
                Component: Login
            }
        ]

    },
    {

    }
])