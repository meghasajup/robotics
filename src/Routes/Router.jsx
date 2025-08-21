import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Homepage from '../Pages/Homepage'
import { HomePageLayout } from '../Layout/HomePageLayout'
import ProductAndService from '../Pages/ProductAndService'
import CaseStudies from '../Pages/CaseStudies'
import Research from '../Pages/Research'
import Blog from '../Pages/Blog'
import Contact from '../Pages/Contact'

export const router = createBrowserRouter([
    {
        path: "/",
        element: <HomePageLayout />,
        children: [
            {
                path: "",
                element: <Homepage />,
            },
            {
                path: "products&services",
                element: <ProductAndService />
            },
            {
                path: "case-studies",
                element: <CaseStudies />
            },
            {
                path: "research",
                element: <Research />
            },
            {
                path: "blog",
                element: <Blog />
            },
            {
                path: "contact-us",
                element: <Contact />
            }
        ]
    },
])
