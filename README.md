# for-my-boyfriend ♥

Um app para o Halan nunca esquecer que é amado.

## Rodar com Docker

```bash
docker compose up -d --build
```

Abra <http://localhost:8080>. Para usar outra porta: `PORT=3000 docker compose up -d`.

Para parar: `docker compose down`.

## Desenvolvimento

Precisa de Node 22 ou mais novo.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # gera a pasta dist/
```

## Onde mudar as coisas

| O quê | Arquivo |
| --- | --- |
| Texto da carta | `src/pages/text/letter.js` |
| Nomes da tela inicial | `src/pages/home/index.jsx` |
| Cores e fontes | `src/index.css` |
| Música e capa | `src/assets/` |
