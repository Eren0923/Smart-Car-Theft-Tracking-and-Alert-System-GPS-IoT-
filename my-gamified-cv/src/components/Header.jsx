import React from 'react';

const Header = ({ profile }) => {
  return (
    <header style={{ padding: '1rem', borderBottom: '1px solid #ddd', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <h1 style={{ margin: 0 }}>{profile.name}</h1>
        <small>{profile.headline}</small>
      </div>
      <div style={{ fontSize: '0.8rem' }}>
        {profile.location}
      </div>
    </header>
  );
};

export default Header;
