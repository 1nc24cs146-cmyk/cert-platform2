const EnterpriseSection = () => {
  return (
    <div style={{
      backgroundColor: '#f5f7f9',
      padding: '5rem 2rem',
      textAlign: 'center',
      borderTop: '1px solid #e2e8f0',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h2 style={{
        fontSize: '2.5rem',
        fontWeight: 'bold',
        color: '#1a2b4c',
        marginBottom: '1rem'
      }}>Enterprise — coming soon</h2>
      <p style={{
        color: '#64748b',
        fontSize: '1.1rem',
        maxWidth: '700px',
        margin: '0 auto 2rem auto',
        lineHeight: '1.6'
      }}>
        Multiple users, custom domains, and organization-wide rollout for manufacturer groups and distributors running presentations across locations.
      </p>
      <button style={{
        backgroundColor: 'transparent',
        border: '1px solid #1a2b4c',
        color: '#1a2b4c',
        padding: '0.8rem 1.5rem',
        borderRadius: '24px',
        fontSize: '1rem',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
      }}
      onMouseOver={(e) => { e.target.style.backgroundColor = '#1a2b4c'; e.target.style.color = '#fff'; }}
      onMouseOut={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#1a2b4c'; }}
      >
        Want early access? Get in touch →
      </button>
    </div>
  );
};

export default EnterpriseSection;
