import React from 'react';

const Navbar = () => {
  return (
    <div class="navbar bg-base-100 shadow-sm">
      <div class="flex-1">
        <a class="btn btn-ghost text-xl">daisyUI</a>
      </div>
      <div class="flex-none">
        <button class="btn flex">
          0 Coin
        </button>
      </div>
    </div>
  );
};

export default Navbar;

