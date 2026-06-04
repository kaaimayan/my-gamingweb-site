import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './body.css';

function Body(props) {
  const purchased = localStorage.getItem(props.name) === "true";
  const navigate = useNavigate();

  function Byegame() {
    console.log('Game Purchased');
    navigate('/Pay', {
      state: {
        price: props.price,
        name: props.name,
      }
    });
  }

  return (
    <div className='body'>

      <img src={props.image} alt={props.name} />

      <div className="card-content">

        <h3>{props.name}</h3>

        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          className='details-link'
        >
          View Details
        </a>

        <p className='price'>{props.price}</p>

        <p className='about'>{props.aboutGame}</p>

       
        <button
      onClick={Byegame}
      className='buy-btn'
      disabled={purchased}
        >
          Buy Now
        </button>

        <p className='purchase-text'>
          {purchased ? 'Purchased ✅' : 'Not Purchased'}
        </p>

      </div>

    </div>
  );
}

export default Body;
