export default function App() {
  return (
    <div style={{ 
      backgroundColor: '#141414', 
      minHeight: '100vh', 
      color: 'white',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ fontSize: '48px', marginBottom: '20px' }}>RedFlix</h1>
      <p style={{ fontSize: '24px' }}>Site de streaming de filmes e séries</p>
      <div style={{ marginTop: '40px' }}>
        <h2>Funcionalidades:</h2>
        <ul style={{ fontSize: '18px', lineHeight: '2' }}>
          <li>✅ Sistema de autenticação</li>
          <li>✅ Catálogo de filmes e séries</li>
          <li>✅ Player de vídeo integrado</li>
          <li>✅ Sistema IPTV com HLS.js</li>
          <li>✅ Interface estilo Netflix</li>
        </ul>
      </div>
      <div style={{ 
        marginTop: '40px', 
        padding: '20px', 
        backgroundColor: '#E50914',
        borderRadius: '8px',
        maxWidth: '600px'
      }}>
        <p style={{ fontSize: '16px', margin: 0 }}>
          Este é um projeto completo de streaming exportado do Figma.
          O site está sendo preparado para deploy permanente.
        </p>
      </div>
    </div>
  );
}
