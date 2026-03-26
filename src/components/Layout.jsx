import Nav from './Nav'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className='flex flex-col min-h-screen justify-between'>
      <Nav></Nav>
      <div className="container">
        <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  )
}