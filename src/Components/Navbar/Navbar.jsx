import React from 'react';
import logo from '../../assets/logo.png'
const Navbar = ({coins}) => {
  return (
    <div className="navbar bg-base-100 container mx-auto pt-12">
      <div className="flex-1">
        <a href=''><img src={logo} alt="" /></a>
      </div>
      <div className="flex items-center gap-12">
        <span>Home</span>
        <span>Fixture</span>
        <span>Teams</span>
        <span>Schedules</span>
        <button className="btn flex">
          {coins} Coin
        </button>
      </div>
    </div>
  );
};

export default Navbar;

