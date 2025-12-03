import './App.css';
import './components/HomePage.css';
import './components/ContactPage.css';
import './components/About.css';
import './props/props.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Routers from './components/router';
import LoginPage from './Login_Singup/Login_singup';
import Sum from './components/React_concepts/Currying';
import HelloWithBorder from './components/React_concepts/Hoc';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* SHOW LOGIN FIRST */}
        <Route path="/" element={<LoginPage />} />

        {/* ALL OTHER PAGES AFTER LOGIN */}
        <Route 
          path="/*"
          element={
            <>
              <Navbar />
              <Routers />
                      <Sum/>
                      <HelloWithBorder/>

            </>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
