import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Hearts from '../../components/Hearts';
import Player from './player';
import useTypewriter from './useTypewriter';
import { letter, title } from './letter';
import './index.css';

export default function Text() {
  const [started, setStarted] = useState(false);
  const { output, done, skip, restart } = useTypewriter(letter, started);
  const scroller = useRef(null);
  const follow = useRef(true);

  // Acompanha a escrita, a menos que a pessoa tenha subido para reler.
  useEffect(() => {
    const el = scroller.current;
    if (follow.current) el.scrollTop = el.scrollHeight;
  }, [output]);

  function onScroll() {
    const el = scroller.current;
    follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
  }

  function readAgain() {
    follow.current = true;
    scroller.current.scrollTop = 0;
    restart();
  }

  return (
    <main className="text-page">
      <Hearts count={done ? 36 : 12} />

      <aside className="side">
        <Link to="/" className="back">
          ← voltar
        </Link>
        <Player onPlay={() => setStarted(true)} />
      </aside>

      <article className="paper">
        <div className="paper-scroll" ref={scroller} onScroll={onScroll} tabIndex={0}>
          {started ? (
            <>
              <h1>{title}</h1>
              <p className="sr-only">{letter}</p>
              <p className={`letter ${done ? '' : 'is-typing'}`} aria-hidden="true">
                {output}
              </p>
              {done && <div className="seal">♥</div>}
            </>
          ) : (
            <div className="waiting">
              <span className="waiting-icon" aria-hidden="true">
                💌
              </span>
              <h1>Tem uma carta para você</h1>
              <p>Aperte o play para abrir.</p>
            </div>
          )}
        </div>

        {started && (
          <button type="button" className="action" onClick={done ? readAgain : skip}>
            {done ? 'ler de novo' : 'mostrar tudo'}
          </button>
        )}
      </article>
    </main>
  );
}
