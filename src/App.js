import './App.css';
import Header from "./components/Header";
import { BrowserRouter, Link, Route, Routes, Navigate } from "react-router-dom";
import Home from './Pages/Home';
import About from './Pages/About';
import Profile from './Pages/Profile';
import NotFound from './Pages/NotFound';
import Posts from './Pages/Posts';
import EditProfile from './Pages/EditProfile';
import ViewProfile from './Pages/ViewProfile';
import { useState } from 'react';

function App() {
  const [login, setLogin] = useState(false);

  console.log("login variable -- " + login);

  return (
    <>
      <BrowserRouter>
        <div className="App">
          <Header />
          <button onClick={() => setLogin(!login)}>
            {login ? "log out" : "login"}
          </button>
        </div>
        <ul className='nav'>
          <li>
            <Link to='/'>Home</Link>
          </li>
          <li>
            <Link to='/about'>About</Link>
          </li>
          <li>
            <Link to='/profile'>Profile</Link>
          </li>
        </ul>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          {/* <Route path='/profile' element={<Profile login={login} />} /> */}
          <Route
            path='/profile'
            element={<Profile login={login} />}
          >
            <Route path="viewprofile" element={<ViewProfile />} />
            <Route path="editprofile" element={<EditProfile />} />
          </Route>
          {/* this is wrong {login ? <Profile /> : <Navigate to="/" replace />} */}
          <Route path='/post/:id' element={<Posts />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;


/*
below would refresh the page

<ul className='nav'>
        <li>
          <a href='/'>Home</a>
        </li>
        <li>
          <a href='/about'>About</a>
        </li>
        <li>
          <a href='/profile'>Profile</a>
        </li>
      </ul>
*/