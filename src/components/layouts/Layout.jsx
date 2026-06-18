
import Header from './Header'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <>
    <Header/>
    <section style={{minHeight:'93vh'}}>
        <Outlet/>
    </section>
    <Footer/>

    
    </>
    
  )
}

export default Layout