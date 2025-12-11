import {createBrowserRouter, RouterProvider} from "react-router-dom";
import {lazy, Suspense} from "react";


const LazyBlogPost = lazy(()=>{
    new Promise((resolve, reject)=>{setTimeout(()=>resolve('done'),1000)})
    return import ("../Pages/BlogList.tsx")});
    const routes = createBrowserRouter([
    {
        path:'/post',
        element:<Suspense fallback={<div>Loading</div>}><LazyBlogPost/></Suspense>,
        // loader: async ()=>{
        //     return await fetch('https://jsonplaceholder.typicode.com/posts').then(res=>res.json())
        // }
    },
]);


export const AppRouterProvider = ({children})=>{
    return(<>
          <RouterProvider router={routes}>
              {children}
          </RouterProvider>

    </>)
}