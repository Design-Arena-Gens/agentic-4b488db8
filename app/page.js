export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        textAlign: 'center',
        padding: '40px'
      }}>
        <svg width="300" height="300" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">
          {/* Background circle */}
          <circle cx="150" cy="150" r="140" fill="white" opacity="0.95"/>

          {/* Letter C */}
          <path d="M 90 150 A 60 60 0 1 1 90 149.9"
                fill="none"
                stroke="#667eea"
                strokeWidth="20"
                strokeLinecap="round"/>

          {/* Letter E - stylized */}
          <rect x="130" y="100" width="15" height="100" fill="#764ba2"/>
          <rect x="130" y="100" width="40" height="15" fill="#764ba2"/>
          <rect x="130" y="142.5" width="35" height="15" fill="#764ba2"/>
          <rect x="130" y="185" width="40" height="15" fill="#764ba2"/>

          {/* Letter K */}
          <rect x="190" y="100" width="15" height="100" fill="#667eea"/>
          <path d="M 205 150 L 240 100"
                stroke="#667eea"
                strokeWidth="15"
                strokeLinecap="round"/>
          <path d="M 205 150 L 240 200"
                stroke="#667eea"
                strokeWidth="15"
                strokeLinecap="round"/>

          {/* Letter U - positioned after K */}
          <path d="M 65 100 L 65 160 A 25 25 0 0 0 115 160 L 115 100"
                fill="none"
                stroke="#764ba2"
                strokeWidth="15"
                strokeLinecap="round"/>
        </svg>

        <h1 style={{
          fontSize: '72px',
          fontWeight: 'bold',
          color: 'white',
          margin: '20px 0',
          textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
          letterSpacing: '4px'
        }}>
          CEKU
        </h1>

        <p style={{
          fontSize: '20px',
          color: 'rgba(255,255,255,0.9)',
          fontWeight: '300',
          letterSpacing: '2px'
        }}>
          Innovation · Design · Technology
        </p>
      </div>
    </main>
  );
}
