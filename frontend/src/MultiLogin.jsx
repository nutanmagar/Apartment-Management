import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function MultiLogin() {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(false);

  const roles = [
    {
      title: 'Resident Login',
      path: '/user-login',
      color: '#6c5ce7'
    },
    {
      title: 'Secretary Login',
      path: '/secretary-login',
      color: '#00b894'
    },
    {
      title: 'Security Login',
      path: '/security-login',
      color: '#d63031'
    }
  ];

  return (
    <div className={`container ${isDark ? 'dark' : ''}`}>
      <button
        className="theme-toggle"
        onClick={() => setIsDark(!isDark)}
        aria-label="Toggle theme"
      >
        <i className={`fas ${isDark ? 'fa-sun' : 'fa-moon'}`} />
      </button>

      <div className="content">
        <h1 className="title">
          <span>Harmony</span>
          <span className="gradient-text">Residence Portal</span>
        </h1>

        <div className="vertical-stack">
          {roles.map((role, index) => (
            <button
              key={index}
              className="role-button"
              style={{ backgroundColor: role.color }}
              onClick={() => navigate(role.path)}
            >
              {role.title}
            </button>
          ))}
        </div>
      </div>

      <style jsx global>{`
        :root {
          --primary: ${isDark ? '#2d3436' : '#ffffff'};
          --secondary: ${isDark ? '#444' : '#ffffff'};
          --text: ${isDark ? '#ffffff' : '#2d3436'};
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          
        }

        body {
          font-family: 'Inter', sans-serif;
          background: var(--primary);
          transition: background 0.3s ease;
          color: var(--text);
        }

        .container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background-image: url('https://www.carrere-promotion.com/sites/default/files/2023-01/Community_Vue_Jardin_WEB_0.jpg');
          background-size: cover;
          background-position: center;
          padding: 2rem;
        }

        .theme-toggle {
          position: fixed;
          top: 2rem;
          right: 2rem;
          width: 3rem;
          height: 3rem;
          border: none;
          border-radius: 50%;
          background: var(--secondary);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          cursor: pointer;
          transition: all 0.3s ease;
          color: var(--text);
        }

        .content {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(18px);
          border-radius: 2rem;
          padding: 3rem 2rem;
          width: 100%;
          max-width: 400px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .title {
          font-size: 2.2rem;
          margin-bottom: 2rem;
        }

        .gradient-text {
          background: linear-gradient(45deg, #6366f1, #8b5cf6);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .vertical-stack {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .role-button {
          padding: 1rem 1.5rem;
          font-size: 1.1rem;
          font-weight: 600;
          color: #fff;
          border: none;
          border-radius: 0.75rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
        }

        .role-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
        }

        @media (max-width: 480px) {
          .content {
            padding: 2rem 1.5rem;
          }

          .title {
            font-size: 1.8rem;
          }
        }
      `}</style>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css');
      `}</style>
    </div>
  );
}
