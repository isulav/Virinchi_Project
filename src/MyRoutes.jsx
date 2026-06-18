import { BrowserRouter, Route, Routes } from 'react-router-dom'
import First from './First'
import Second from './Second'
import LetConstVar from './pages/LetConstVar'
import RevisionLayout from './components/layouts/RevisionLayout'
import PageNotFound from './pages/PageNotFound'
import Layout from './components/layouts/Layout'
import Homepage from './pages/Homepage'
import AboutUs from './pages/AboutUs'
import Services from './pages/Services'
import Contact from './pages/Contact'

const MyRoutes = () => {
  return (
    <BrowserRouter>
    <Routes> 

      <Route element={<Layout />} >

        {/*landing page*/}
        <Route index element={<Homepage />} />
        {/* or */}
        {/* <Route path='/' element={<First />} /> */}

        <Route path='/second' element={<Second />} />
        
        <Route path='/topic1' element={<LetConstVar />} />

        <Route path='/revision' element={<RevisionLayout />} >  
            <Route path='topic1' element={<LetConstVar />} />
            <Route path='first' element={<First />} />
        </Route> // nested route

        <Route path = '*' element={<PageNotFound />} /> 

        <Route path='/About' element={<AboutUs />} />


     <Route path = '/services' element={<Services/>} />
      <Route path = '/Contact' element={<Contact />} />
     </Route>
     


    </Routes>
    

     </BrowserRouter>

  )
}

export default MyRoutes
