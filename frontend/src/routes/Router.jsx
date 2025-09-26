import '../index.css'
import {createBrowserRouter, Navigate, RouterProvider} from 'react-router-dom'
import App from '../App'
import Home from '../pages/Home'
import CreateNews from '../pages/CreateNews'
import Detail from'../pages/Detail'
import Login from '../pages/Login'
import Register from '../pages/Register'
import { useContext } from 'react'
import { UserContext } from '../context/UserContext'


const Router = () => {

    let {user} = useContext(UserContext)

    console.log(user);
    

    const router = createBrowserRouter([
  {
    path : '/',
    element : <App />,
    children : [
    {
      
      path : '/',
      element : user ? <Home /> : <Navigate to='/login' />
    },
    {
      path : '/createNews',
      element :  user ? <CreateNews /> : <Navigate to='/login' />
    },
    {
      path : '/updateNews/:id',
      element : <CreateNews />
    },
    {
      path : '/detailNew/:id',
      element : <Detail />
    },
    {
      path : '/login',
      element : !user ? <Login /> : <Navigate to='/' />
    },
    {
      path : '/register',
      element : !user ? <Register /> : <Navigate to='/' />
    }

    ]
  }
])

  return (
    <RouterProvider router={router}/>
  )
}

export default Router
