import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";
import MyProfile from "../Pages/MyProfile";
import AuthLayout from "../Layouts/AuthLayout";
import SignUp from "../Pages/SignUp";
import Login from "../Pages/Login";
import AllSkills from "../Pages/AllSkills";
import SkillDetails from "../Pages/SkillDetails";
import PrivateRoute from "./PrivateRoute";
import PageError from "../ErrorHandling/PageError";
import LoadingSpinner from "../Components/LoadingSpinner";
import ForgetPassword from "../Pages/ForgetPassword";
import ProfileLayout from "../Layouts/ProfileLayout";
import UpdateProfile from "../Pages/UpdateProfile";
import TopProviderDetails from "../Pages/TopProviderDetails";
import JoinProviderFrom from "../Pages/JoinProviderFrom";

export const router = createBrowserRouter([
    { 
        path: '/',
        Component: HomeLayout,
        errorElement: <PageError/>,
        children: [
            {
                index: true,
                Component: Home
            },
           
          
            
        ]

    },
    {
        path: '/skills',
        Component: AllSkills,
        errorElement: <PageError/>,
        loader: ()=>fetch('/skills.json').then(res=>res.json()),
        hydrateFallbackElement: <LoadingSpinner/>

    },
    {
        path: '/skills-details/:id',
        element: <PrivateRoute>
            <SkillDetails/>
        </PrivateRoute>,
         errorElement: <PageError/>,
        loader: ()=> fetch('/skills.json').then(res=>res.json()),
        hydrateFallbackElement: <LoadingSpinner/>
    },
    

    {
        path: '/auth',
        Component: AuthLayout,
         errorElement: <PageError/>,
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
       path: '/forget-password',
       Component: ForgetPassword
    },
      {
                path: '/profileLayout',
                Component: ProfileLayout,
                errorElement: <PageError/>,
                children: [
                    {
                        path: '/profileLayout/profile',
                        Component: MyProfile
                       
                    },
                           {
                        path:'/profileLayout/profile-update',
                        Component: UpdateProfile
                    }
                   

                ]

            },
            {
                path: '/provider-details/:id',
                Component: TopProviderDetails,
                loader: ()=>fetch('/providerData.json').then(res=>res.json()),
               hydrateFallbackElement: <LoadingSpinner/>
                
            },
            {
                path: '/join-provider',
                Component: JoinProviderFrom
            }
])