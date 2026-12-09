import { useState, useEffect, useRef } from 'react'

const emojis = ["🍕", "🚀", "🔥", "👽", "🎈", "⚽"]

function createDeck() {
  const deck = [...emojis, ...emojis].map((emoji, index) => ({
    id: index,
    emoji: emoji,
  }));
  return deck.sort(() => Math.random() - 0.5);
}

function App() {
  // все карточки игры
  const [cards, setCards] = useState(createDeck);
  // открытые карточки
  const [flipped, setFlipped] = useState([]);
  // найденные карточки
  const [matched, setMatched] = useState([]);
  // сколько ходов сделано
  const [moves, setMoves] = useState(0);
  // блокировка карточки для нажатия
  const [locked, setLocked] = useState(false);
  const timerRef = useRef(null);

  function handleCardClick(card) {
    if (locked ||
      flipped.includes(card.id) ||
      matched.includes(card.id)
    ) {
      return;
    }
    const nextFlipped = [...flipped, card.id];
    setFlipped(nextFlipped);
    if (nextFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      setLocked(true);
      const first = cards.find((item) => item.id === nextFlipped.at(0));
      const second = cards.find((item) => item.id === nextFlipped.at(1));
      if (first.emoji === second.emoji) {
        setMatched((prev) => [...prev, first.id, second.id]);
        setFlipped([]);
        setLocked(false);
      } else {
        timerRef.current = setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 1000); 
      }
    }
  }

  useEffect(() => { clearTimeout(timerRef.current);}, []);

  function restartGame() {
    clearTimeout(timerRef.current);
    setCards(createDeck);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
  }

  const isWon = matched.length === cards.length;

  return (
    <div className="app">
      <header className='header'>
        <div className="logo">MEMORY GAME</div>
        <p>ТРЕНАЖЕР ПАМЯТИ</p>
      </header>
      <main className='game'>
        <h1>Найди все пары</h1>
        <p className="description">
          Открывай карточки и запоминай расположение
        </p>
        <div className="stats">
          <div className="stat">
            <span>ХОДЫ</span>
            <strong>{moves}</strong>
          </div>
          <div className="stat">
            <span>НАЙДЕНО ПАР</span>
            <strong>{matched.length / 2} / 6</strong>
          </div>
        </div>
        <div className="board">
          {cards.map((card) => {
            const isFlipped = flipped.includes(card.id);
            const isMatched = matched.includes(card.id);
            return (
              <button
                key={card.id}
                className={`card ${
                  isFlipped || isMatched ? "open" : ""
                } ${isMatched ? "matched" : ""}`}
                onClick={() => handleCardClick(card)}
                disabled={isFlipped || isMatched || locked}
              >
                <span>{isFlipped || isMatched ? card.emoji : "?"}</span>
              </button>
            );
          })}
        </div>

        {isWon && (
          <div className='win-message'>
            Поздравляем! Все пары найдены! <br />
            Ты справился за {moves} ходов!
          </div>
        )}
        
        <button className='restart' onClick={restartGame}>
          Новая игра
        </button>
      </main>
      
      <footer>MADE WITH REACT ®</footer>
    </div>
  )
}
// https://pastein.ru/ucmhhya272

export default App
