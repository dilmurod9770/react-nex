import { useState } from "react";
import Button from "./butt";
import Input from "./input";

function App() {
    const [inp, setInp] = useState("");
    const [son, setSon] = useState("");
    const [pas, setPas] = useState("");
    const [texare, setTexare] = useState("");
    const [ism, setIsm] = useState("");
    const [email, setEmail] = useState("");
    const [tel, setTel] = useState("");
    const [xabar, setXabar] = useState("");


  return (
    <div >
<Button variant="contained" size="small">Save</Button>
<Button variant="outlined" size="medium">  Edit</Button>
<Button variant="text" size="large">Cancel</Button> <hr />
<input type="text" value={inp} placeholder="🔍 Qidiruv: " onChange={(e) => setInp(e.target.value)} />
   {inp ?(
    <h2>🔍 Qidiruv:{inp} </h2>):(
      <h3>Qidiruv boshlash uchun yozishni boshlang...</h3>
    )} <hr />
  
      <input type="text" value={son} placeholder="son " onChange={(e) => setSon(e.target.value)} />
   <h3 style={{color: son.length > 20 ? "red" :"blue"}}> Belgilar soni: {son.length}</h3>
    <hr />

    <input type="text" value={pas} placeholder="🔍 Qidiruv: " onChange={(e) => setPas(e.target.value)} />
     {pas.length === 0?(
      <h3>Parol kiriting</h3>): pas.length < 5 ?(<h3>🔴 Weak</h3>):pas.length < 10?(<h3>🟡 Medium</h3>):pas.length  === 11(<h3>
🟢 Strong
</h3>)} 
<hr />
<textarea onChange={(e) => setTexare(e.target.value)}>
</textarea>
<h3>Belgilar:{texare.length}</h3>
{texare.length > 100 &&(<h3 style={{color:"red"}}>⚠️ Juda uzun matn</h3>)}
    <hr />
      <Input
        label="Ism"
        placeholder="Ismingizni kiriting"
        type="text"
      />

      <Input
        label="Email"
        placeholder="Email kiriting"
        type="email"
      />

      <Input
        label="Parol"
        placeholder="Parol kiriting"
        type="password"
      />
      <hr />


      
        <input
        type="text"
        placeholder="Ism"
        value={ism}
        onChange={(e) => setIsm(e.target.value)}
      />
      <br /><br />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="tel"
        placeholder="Telefon raqam"
        value={tel}
        onChange={(e) => setTel(e.target.value)}
      />
      <br /><br />

      <textarea
        placeholder="tex"
        value={xabar}
        onChange={(e) => setXabar(e.target.value)}
      ></textarea>
      
      <h3>ismi:{ism}</h3>
      <h3>email:{email}</h3>
      <h3>tel:{tel}</h3>
        <h3>xabar:{xabar}</h3>
    </div>
    
  );
}

export default App;


/* 


  const [inp, setInp] = useState("");

  const rang = inp.length < 5 ? "red" : "green";

    <div >
      <h1>{inp}</h1>
      <input type="text"
        value={inp}
        onChange={(e) => setInp(e.target.value)}
        style={{
          outlineColor: rang,
          color: rang,}}
      />

    </div>*/