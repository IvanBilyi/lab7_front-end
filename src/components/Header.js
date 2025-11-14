import React from 'react';

//функціональний компонент (function)
function Header(props) {
  return (
    <header>
      <h2>{props.title}</h2>
    </header>
  );
}

export default Header;