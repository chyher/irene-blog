import React from 'react';
import { Link } from 'react-router-dom';

export const NotFound: React.FC = () => {
  return (
    <div
      style={{
        padding: '100px 20px',
        textAlign: 'center',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <h1
        style={{
          fontSize: '8rem',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #00f5ff, #ff00aa)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        404
      </h1>
      <p
        style={{
          fontSize: '1.5rem',
          color: '#9898a8',
          marginTop: '16px',
        }}
      >
        页面走丢了...
      </p>
      <Link
        to="/"
        style={{
          marginTop: '32px',
          padding: '12px 32px',
          background: 'linear-gradient(135deg, #00f5ff, #a855f7)',
          borderRadius: '8px',
          color: '#0a0a0f',
          fontWeight: '600',
        }}
      >
        🏠 返回首页
      </Link>
    </div>
  );
};
