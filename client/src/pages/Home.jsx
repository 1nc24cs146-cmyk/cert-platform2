import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleSubjectClick = (path) => {
    const isLoggedIn = localStorage.getItem('token');
    if (!isLoggedIn) {
      navigate('/login', { state: { message: 'Access Restricted. Please register or login for courses and sandbox.' } });
    } else {
      navigate(path);
    }
  };

  return (
    <main>
      <div className="hero">
        <h1>Master Engineering Architectures</h1>
        <p>Access high-tier engineering courses in Python, Java, and C. Professional certification for the next generation of engineers.</p>
      </div>

      <div className="subjects-grid" style={{ marginBottom: '3rem', padding: '0 2rem' }}>
        <div 
          className="glass-card subject-card" 
          onClick={() => handleSubjectClick('/sandbox')} 
          style={{ cursor: 'pointer', textAlign: 'center', borderColor: 'rgba(0, 210, 255, 0.3)', background: 'rgba(0, 210, 255, 0.05)' }}
        >
          <div style={{ fontSize: '3rem', marginBottom: '1rem', filter: 'drop-shadow(0 0 10px #00d2ff)' }}>👨‍💻</div>
          <h3 style={{ color: '#00d2ff', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Coding Sandbox</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.6', fontSize: '0.9rem' }}>Write, test, and validate your code in real-time with our smart compiler.</p>
          <div style={{ marginTop: '1rem', color: '#00d2ff', fontWeight: 700, fontSize: '0.9rem' }}>Start Coding ➔</div>
        </div>
      </div>

      <div className="subjects-grid">
        <div className="glass-card subject-card">
          <h3>Python Certification</h3>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '2rem' }}>Master dynamic typing, data structures, and algorithms in Python.</p>
          <div style={{ textAlign: 'center' }}>
            <button onClick={() => handleSubjectClick('/certification')} className="btn" style={{ border: 'none', width: '100%', textDecoration: 'none', padding: '1.2rem', display: 'block', background: '#3b82f6', borderRadius: '18px', fontWeight: 700, fontSize: '1.1rem', boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)', color: 'white', cursor: 'pointer' }}>Python Certification</button>
          </div>
        </div>
        <div className="glass-card subject-card">
          <h3>Java Certification</h3>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '2rem' }}>Deep dive into OOP, JVM architecture, and enterprise Java.</p>
          <div style={{ textAlign: 'center' }}>
            <button onClick={() => handleSubjectClick('/certification')} className="btn" style={{ border: 'none', width: '100%', textDecoration: 'none', padding: '1.2rem', display: 'block', background: '#f59e0b', borderRadius: '18px', fontWeight: 700, fontSize: '1.1rem', boxShadow: '0 10px 30px rgba(245, 158, 11, 0.3)', color: 'white', cursor: 'pointer' }}>Java Certification</button>
          </div>
        </div>
        <div className="glass-card subject-card">
          <h3>C Certification</h3>
          <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '2rem' }}>Understand memory management, pointers, and system-level programming.</p>
          <div style={{ textAlign: 'center' }}>
            <button onClick={() => handleSubjectClick('/certification')} className="btn" style={{ border: 'none', width: '100%', textDecoration: 'none', padding: '1.2rem', display: 'block', background: '#10b981', borderRadius: '18px', fontWeight: 700, fontSize: '1.1rem', boxShadow: '0 10px 30px rgba(16, 185, 129, 0.3)', color: 'white', cursor: 'pointer' }}>C Language Certification</button>
          </div>
        </div>
      </div>

      <div style={{ textAlign: 'center', margin: '6rem 2rem', padding: '4rem 2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '40px', border: '1px solid rgba(255,255,255,0.05)' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: 800, color: 'white', marginBottom: '1rem', letterSpacing: '-1px' }}>Master Logic Sandbox</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto 3rem auto', lineHeight: '1.6' }}>Access all 75 high-difficulty programming challenges (25 per language) in our smart sandbox environment.</p>
        
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => handleSubjectClick('/sandbox?subject=python')} className="btn" style={{ border: 'none', cursor: 'pointer', minWidth: '280px', padding: '1.5rem', background: '#3b82f6', borderRadius: '18px', fontSize: '1.3rem', fontWeight: 700, color: 'white', boxShadow: '0 10px 40px rgba(59, 130, 246, 0.4)' }}>Python Sandbox</button>
          <button onClick={() => handleSubjectClick('/sandbox?subject=java')} className="btn" style={{ border: 'none', cursor: 'pointer', minWidth: '280px', padding: '1.5rem', background: '#f59e0b', borderRadius: '18px', fontSize: '1.3rem', fontWeight: 700, color: 'white', boxShadow: '0 10px 40px rgba(245, 158, 11, 0.4)' }}>Java Sandbox</button>
          <button onClick={() => handleSubjectClick('/sandbox?subject=c')} className="btn" style={{ border: 'none', cursor: 'pointer', minWidth: '280px', padding: '1.5rem', background: '#10b981', borderRadius: '18px', fontSize: '1.3rem', fontWeight: 700, color: 'white', boxShadow: '0 10px 40px rgba(16, 185, 129, 0.4)' }}>C Sandbox</button>
        </div>
      </div>
    </main>
  );
};

export default Home;
