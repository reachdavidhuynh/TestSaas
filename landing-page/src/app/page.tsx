import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: '#f9fafb' }}>
      <main style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Welcome to TestSaas</h1>
        <p style={{ fontSize: '1.25rem', marginBottom: '2rem', color: '#555' }}>
          The simplest way to launch your SaaS idea. Deploy instantly with Vercel.
        </p>
        <a
          href="https://vercel.com/new"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            padding: '0.75rem 2rem',
            background: '#000',
            color: '#fff',
            borderRadius: '8px',
            fontWeight: 'bold',
            textDecoration: 'none',
            fontSize: '1.1rem',
            transition: 'background 0.2s',
          }}
        >
          Get Started
        </a>
      </main>
    </div>
  );
}
