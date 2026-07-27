import './App.css';
import { useState } from 'react';
import { sculptureList } from "./data";
function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [like, setlike] = useState(0);
  const [name, setName] = useState("ali")
  const [chiroq, setChiroq] = useState("💡 OFF")
  const [login, setLogin] = useState("False")
  const [emoj, setEmoj] = useState(" 😀 Happy")
  const [rang, setRang] = useState("true")
  const [ball, setBall] = useState("65")
  const [matn, setMatn] = useState(true)
  const languages = ["JavaScript", "Python", "Java", "C#", "Go"];
  const [till, setTill] = useState(0);

  const alMatn = () => {
    setMatn(matn === "Bu matn ko'rinib turibdi." ? " " : "Bu matn ko'rinib turibdi.")
  }

  const butt = () => {
    setChiroq(chiroq === "💡 OFF" ? "💡 ON" : "💡 OFF")
  }

  const alName = () => {
    setName(name === "ali" ? "vali" : "ali")
  }

  const handleNext = () => {
    if (activeIndex === sculptureList.length - 1) {
      setActiveIndex(0)
    } else {
      setActiveIndex(activeIndex + 1)
    }
  }

  const handlePrev = () => {
    if (activeIndex === 0) {
      setActiveIndex(sculptureList.length - 1)
    } else {
      setActiveIndex(activeIndex - 1)
    }
  }


  const tillNext = () => {
    if (till === languages.length - 1) {
      setTill(0);
    } else {
      setTill(till + 1);
    }
  };

  const tillPrev = () => {
    if (till === 0) {
      setTill(languages.length - 1);
    } else {
      setTill(till - 1);
    }
  };
  return (
    <div>
      <button onClick={handleNext}>Next</button>
      <button onClick={handlePrev}>prev</button>
      <div>
        <img src={sculptureList[activeIndex].url} alt={sculptureList[activeIndex].alt} />
        <h1>{sculptureList[activeIndex].name}</h1>
        <h2>{sculptureList[activeIndex].artist}</h2>
        <p>{sculptureList[activeIndex].description}</p>
        <hr />
      </div>
      <div>
        <h1>{count}</h1>
        <div>
          <button onClick={() => setCount(count - 1)}>- </button>
          <button onClick={() => setCount(count + 1)}>+ </button>
          <hr />
        </div>
        <div>
          <h1>{like}</h1>
          <button onClick={() => setlike(like + 1)}> ❤️ Likes </button>
          <hr />
        </div>
        <div>
          <h1>{name}</h1>
          <button onClick={alName}>ism almashsinmi</button>
          <hr />
        </div>
        <div>
          <h1>{chiroq}</h1>
          <button onClick={butt}>chiroq</button>
          <hr />
        </div>
        <div>
          <h2>{login ? "✅ Xush kelibsiz!" : "❌ Login qilinmagan"}</h2>
          <button onClick={() => setLogin(!login)}>  holat almashtirish </button>
          <hr />
        </div>
        <div>
          <h2>Current Mood:{emoj}</h2>
          <button onClick={() => setEmoj('😀 Happy')}>😀 Happy</button>
          <button onClick={() => setEmoj('😢 Sad')}>😢 Sad</button>
          <button onClick={() => setEmoj('😎 Cool')}>😎 Cool</button>
          <hr />
        </div>
        <div>
          <h1 style={{ color: rang ? 'black' : 'yellow' }}>React JS</h1>
          <button onClick={() => setRang(!rang)}>rangni o'zgartirish</button>
          <hr />
        </div>
        <div>
          <h2>Ball: {ball}</h2>
          <h2>{ball >= 70 ? "✅ O'tdi" : "❌Yiqildi"}</h2>
          <button onClick={() => setBall(ball + 5)}>+5</button>
          <button onClick={() => setBall(ball - 5)}>-5</button>
          <hr />
        </div>
        <div>
          <h1>{matn}</h1>
          <button onClick={alMatn}>matn almashtirish</button>
          <hr />
        </div>
        <div>
           <h1>{languages[till]}</h1>
          <button onClick={tillNext}>Next</button>
          <button onClick={tillPrev}>prev</button> 
        </div>
      </div>
    </div>
  )
}

export default App
