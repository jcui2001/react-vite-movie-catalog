import { useState, useEffect } from 'react'
import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Search from './components/search.jsx'

const Card = ({ title }) => {
  const [count, setCount] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);

  useEffect(
    () => {
      console.log(`${title} has been liked: ${hasLiked}`);
    }, [hasLiked]);

  return (
    <div className="card" onClick={() => setCount((prevState) => prevState + 1)}>
      <h2>{title} <br/> {count || null}</h2>

      <button onClick={() => setHasLiked(!hasLiked)}>
        { hasLiked ? 'Liked' : 'Like' }
      </button>
    </div>
  )
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [hasLiked, setHasLiked] = useState(false);

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <h1>Find <span className="text-gradient">Movies</span> You'll Enjoy Without The Hassle! </h1>
        </header>
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>
    </main>
  )
}

export default App