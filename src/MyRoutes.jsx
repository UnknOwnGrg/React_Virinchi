
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import First from './First'
import Second from './Second'
import LetconstVar from './pages/LetConstVar'
import RevisionLayout from './components/layout/RevisionLayout'
import PageNotFound from './pages/PageNotFound'
import Layout from './components/layout/Layout'




const MyRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>


        {/*landingpage*/}
        <Route index element = {<First name={'Shaktiman'}/>}/>
        {/* /* or}
        Route path='/' element={<First/> */}

        <Route path='/second' element = {<Second />}/>
        <Route path="/revision" element={<RevisionLayout />}>
          <Route path="topic_1" element={<LetconstVar />} />
        </Route>
        
        <Route path='*' element={<PageNotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default MyRoutes
