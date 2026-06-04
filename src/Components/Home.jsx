import React from 'react'
import './Home.css'
import CardList from './CardList';
import HeroSlider from './Heroslider.jsx';

const Home = () => {
  return (
      <div>
    <HeroSlider/>
    <CardList/>
    </div>
  )
}

export default Home;