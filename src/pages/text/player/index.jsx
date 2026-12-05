import { useRef, useState } from 'react';
import './index.css';

import artist from '../../../assets/E-wA.jpeg';
import audioSrc from '../../../assets/shinunaga.mp3';

const SKIP_SECONDS = 10;

function format(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  const s = Math.floor(seconds % 60);
  return `${Math.floor(seconds / 60)}:${String(s).padStart(2, '0')}`;
}

function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function Player({ onPlay }) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  function toggle() {
    const el = audio.current;
    if (el.paused) {
      // A carta abre mesmo se o navegador não conseguir tocar a música.
      onPlay();
      el.play().catch(() => setPlaying(false));
    } else {
      el.pause();
    }
  }

  function seek(to) {
    const el = audio.current;
    el.currentTime = Math.min(Math.max(to, 0), el.duration || 0);
    setTime(el.currentTime);
  }

  return (
    <div className={`player ${playing ? 'is-playing' : ''}`}>
      <audio
        ref={audio}
        src={audioSrc}
        loop
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
      />

      <div className="disc">
        <img src={artist} alt="Capa da música: Fujii Kaze" />
      </div>

      <div className="track">
        <p className="track-name">Shinunoga E-Wa</p>
        <p className="track-artist">Fujii Kaze</p>
      </div>

      <div className="progress">
        <input
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={time}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Posição da música"
          aria-valuetext={format(time)}
          style={{ '--done': `${duration ? (time / duration) * 100 : 0}%` }}
        />
        <div className="times">
          <span>{format(time)}</span>
          <span>{format(duration)}</span>
        </div>
      </div>

      <div className="controls">
        <button type="button" onClick={() => seek(time - SKIP_SECONDS)} aria-label="Voltar 10 segundos">
          <Icon d="M11 6v12l-8.5-6zM21 6v12l-8.5-6z" />
        </button>
        <button type="button" className="play" onClick={toggle} aria-label={playing ? 'Pausar' : 'Tocar'}>
          <Icon d={playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M8 5v14l11-7z'} />
        </button>
        <button type="button" onClick={() => seek(time + SKIP_SECONDS)} aria-label="Avançar 10 segundos">
          <Icon d="M13 6v12l8.5-6zM3 6v12l8.5-6z" />
        </button>
      </div>
    </div>
  );
}
