import React from 'react';
import { Link } from 'react-router-dom';
import Background from '../assets/background.jpg';
import '../styles/Home.css';

function Home() {
  return (
    <div
      className="home"
      style={{ backgroundImage: `url(${Background})` }}
    >
      <div className="overlay">
        <div className="headerContainer">
          <h1>New York Style Pizza & Deli</h1>

          <p>
            Fresh sandwiches, halal food, burgers, subs,
            and deli favorites made fresh every day.
          </p>

          <div className="buttonContainer">
            <Link to="/menu">
              <button className="primaryBtn">
                View Menu
              </button>
            </Link>

            <a href="https://order.toasttab.com/online/new-york-deli">
  <button className="secondaryBtn">
    Order Online
  </button>
</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;