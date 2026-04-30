import { useEffect, useState } from 'react';
import apiClient from './api/client';

function App() {
  const [status, setStatus] = useState('Verificando conectividad...');
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const checkBackendConnection = async () => {
      try {
        if (!apiClient || typeof apiClient.healthCheck !== 'function') {
          throw new Error('Método healthCheck no disponible en apiClient');
        }

        await apiClient.healthCheck();

        if (isMounted) {
          setIsConnected(true);
          setStatus('Conexión backend-frontend verificada correctamente.');
        }
      } catch (error) {
        if (isMounted) {
          setIsConnected(false);
          setStatus(
            `No se pudo verificar la conexión con el backend: ${
              error instanceof Error ? error.message : 'Error desconocido'
            }`
          );
        }
      }
    };

    checkBackendConnection();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        backgroundColor: '#f8fafc',
        color: '#0f172a',
      }}
    >
      <section
        style={{
          width: '100%',
          maxWidth: '680px',
          backgroundColor: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: '0 4px 16px rgba(15, 23, 42, 0.06)',
        }}
      >
        <h1 style={{ marginTop: 0, marginBottom: '0.75rem' }}>
          Setup Frontend listo
        </h1>
        <p style={{ marginTop: 0, marginBottom: '1.5rem', lineHeight: 1.6 }}>
          Esta es una pantalla inicial para validar que la aplicación React está
          funcionando y que la integración con el backend responde
          correctamente.
        </p>

        <div
          role="status"
          aria-live="polite"
          style={{
            padding: '0.875rem 1rem',
            borderRadius: '8px',
            backgroundColor: isConnected ? '#dcfce7' : '#fee2e2',
            color: isConnected ? '#166534' : '#991b1b',
            border: `1px solid ${isConnected ? '#86efac' : '#fecaca'}`,
            fontWeight: 500,
          }}
        >
          {status}
        </div>
      </section>
    </main>
  );
}

export default App;