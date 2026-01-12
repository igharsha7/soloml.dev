import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'soloML — Portfolio'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0a0a0f',
          backgroundImage: 'radial-gradient(circle at 25% 25%, #1a1a2e 0%, transparent 50%), radial-gradient(circle at 75% 75%, #1a1a2e 0%, transparent 50%)',
        }}
      >
        {/* Grid overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        
        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
          }}
        >
          {/* Terminal-style box */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: 'rgba(20, 20, 30, 0.8)',
              border: '2px solid #ef4444',
              borderRadius: '16px',
              padding: '40px 60px',
              boxShadow: '0 0 60px rgba(239, 68, 68, 0.3)',
            }}
          >
            {/* Terminal header */}
            <div
              style={{
                display: 'flex',
                gap: '8px',
                marginBottom: '30px',
              }}
            >
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#eab308' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#22c55e' }} />
            </div>

            {/* Command lines */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                fontFamily: 'monospace',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ color: '#ef4444', fontSize: '28px' }}>❯</span>
                <span style={{ color: '#a1a1aa', fontSize: '28px' }}>whoami</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '40px' }}>
                <span style={{ color: '#ffffff', fontSize: '48px', fontWeight: 'bold' }}>soloML</span>
                <span style={{ color: '#a1a1aa', fontSize: '24px' }}>Harshavardhan • AI/ML Engineer</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '20px' }}>
                <span style={{ color: '#ef4444', fontSize: '28px' }}>❯</span>
                <span style={{ color: '#a1a1aa', fontSize: '28px' }}>cat skills.txt</span>
              </div>
              
              <div style={{ display: 'flex', gap: '16px', paddingLeft: '40px', flexWrap: 'wrap' }}>
                {['AI/ML', 'Cloud', 'Full Stack', 'Web3'].map((skill) => (
                  <span
                    key={skill}
                    style={{
                      backgroundColor: 'rgba(239, 68, 68, 0.2)',
                      border: '1px solid rgba(239, 68, 68, 0.5)',
                      padding: '8px 16px',
                      borderRadius: '8px',
                      color: '#ef4444',
                      fontSize: '20px',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '20px' }}>
                <span style={{ color: '#ef4444', fontSize: '28px' }}>❯</span>
                <span style={{ color: '#22c55e', fontSize: '28px' }}>soloml.dev</span>
                <span style={{ color: '#ef4444', fontSize: '28px', animation: 'blink 1s infinite' }}>_</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
