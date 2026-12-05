import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Hearts from '../../components/Hearts';
import coracao from '../../assets/coracao.png';
import './index.css';

const OPENING_MS = 1600;

export default function Home() {
  const [opening, setOpening] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!opening) return;
    const timer = setTimeout(() => navigate('/text'), OPENING_MS);
    return () => clearTimeout(timer);
  }, [opening, navigate]);

  return (
    <main className={`home ${opening ? 'is-opening' : ''}`}>
      <section className="half half-halan">
        <Hearts count={12} />
        <div className="name">
          <h1>HALAN</h1>
          <p>(Amor de Álison)</p>
        </div>
      </section>

      <section className="half half-alison">
        <Hearts count={12} />
        <div className="name">
          <h2>ÁLISON</h2>
          <p>(Amor de Halan)</p>
        </div>
      </section>

      <div className="heart-area">
        <button
          type="button"
          className="heart-button"
          onClick={() => setOpening(true)}
          disabled={opening}
          aria-label="Começar: abrir sua carta"
        >
          <img src={coracao} alt="" width="346" height="269" />
        </button>
        <span className="hint">toque no coração</span>
      </div>
    </main>
  );
}
