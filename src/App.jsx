import { useState } from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout/Layout";
import About from "./Components/About/About";
import Portfolio from "./Components/Portfolio/Portfolio";
import Contact from "./Components/Contact/Contact";
import Home from "./Components/Home/Home";

let router = createBrowserRouter([
  {
    path:'',
    element: <Layout />,
    children: [
      {
        index:true,
        element:<Home/>
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'portfolio',
        element: <Portfolio />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
    ],
  },
]);


function App() {
  const [count, setCount] = useState(0);

  return(
    <>
    <RouterProvider router={router}></RouterProvider>

    </>
  )
  

}

export default App;
