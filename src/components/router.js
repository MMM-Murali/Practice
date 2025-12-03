import { Routes,Route} from 'react-router-dom'
import Home from './Home'
import Contact from './Contact'
import About from './About'
import Counter from './counter'
import UserDetails from './UserPage'
import Es6 from './Es6/Es6'

const router = () => {
  return (
    <div>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route  path='/Contact' element={<Contact/>}/>
        <Route path='/About' element={<About/>}/>
        <Route path='/Counter' element={<Counter/>}/>
        <Route path='/UserDetails' element={<UserDetails/>}/>
        <Route path='/Es6' element={<Es6/>}/>

      </Routes>
    </div>
  )
}

export default router
