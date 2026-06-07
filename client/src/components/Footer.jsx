import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#0b1121', // Dark blue background matching the image
      color: '#fff',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      padding: '4rem 2rem 2rem 2rem',
      borderTop: '4px solid #eab308' // Yellow top border
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: '2rem',
        marginBottom: '4rem'
      }}>
        
        {/* Brand Section */}
        <div style={{ flex: '1 1 300px', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
          {/* Logo icon approximation */}
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            border: '2px dashed #64748b',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold',
            fontSize: '14px',
            position: 'relative'
          }}>
            CE
            {/* Crosshair accents */}
            <div style={{ position: 'absolute', top: '-5px', width: '2px', height: '5px', background: '#eab308' }}></div>
            <div style={{ position: 'absolute', bottom: '-5px', width: '2px', height: '5px', background: '#eab308' }}></div>
            <div style={{ position: 'absolute', left: '-5px', width: '5px', height: '2px', background: '#eab308' }}></div>
            <div style={{ position: 'absolute', right: '-5px', width: '5px', height: '2px', background: '#eab308' }}></div>
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold', letterSpacing: '-0.5px' }}>CertEngine</span>
        </div>

        {/* Links Section */}
        <div style={{ flex: '2 1 600px', display: 'flex', flexWrap: 'wrap', gap: '4rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4 style={{ color: '#eab308', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Product</h4>
            <Link to="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseOver={e=>e.target.style.color='#fff'} onMouseOut={e=>e.target.style.color='#94a3b8'}>How it works</Link>
            <Link to="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseOver={e=>e.target.style.color='#fff'} onMouseOut={e=>e.target.style.color='#94a3b8'}>Pricing</Link>
            <Link to="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseOver={e=>e.target.style.color='#fff'} onMouseOut={e=>e.target.style.color='#94a3b8'}>Demo</Link>
            <Link to="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseOver={e=>e.target.style.color='#fff'} onMouseOut={e=>e.target.style.color='#94a3b8'}>Tools We Love</Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4 style={{ color: '#eab308', fontSize: '0.8rem', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Company</h4>
            <Link to="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseOver={e=>e.target.style.color='#fff'} onMouseOut={e=>e.target.style.color='#94a3b8'}>About</Link>
            <Link to="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseOver={e=>e.target.style.color='#fff'} onMouseOut={e=>e.target.style.color='#94a3b8'}>FAQ</Link>
            <Link to="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseOver={e=>e.target.style.color='#fff'} onMouseOut={e=>e.target.style.color='#94a3b8'}>Contact</Link>
            <Link to="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseOver={e=>e.target.style.color='#fff'} onMouseOut={e=>e.target.style.color='#94a3b8'}>Privacy Policy</Link>
            <Link to="#" style={{ color: '#94a3b8', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }} onMouseOver={e=>e.target.style.color='#fff'} onMouseOut={e=>e.target.style.color='#94a3b8'}>Terms</Link>
          </div>

        </div>
      </div>

      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        paddingTop: '2rem', 
        borderTop: '1px solid rgba(255,255,255,0.1)',
        textAlign: 'center',
        color: '#64748b',
        fontSize: '0.85rem'
      }}>
        © 2026 CertEngine. Built for AEC professionals. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
