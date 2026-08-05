import { useState } from "react";
import "./App.css";

function App() {
  const [kitob, setKitob] = useState([]);
  const [nomi , setNomi] = useState("");
  const [muallif, setMuallif] = useState("");
   const [filter, setFilter] = useState("Hammasi");
   const [student, setStudent] = useState("Barchasi");
  const add = () =>{
    setKitob([...kitob, {nomi, muallif,   status: false,},])
     setNomi("");
    setMuallif("");
  }
  const hanbut = (index) => {
    const yangi = [...kitob];
    yangi[index].status = !yangi[index].status;
    setKitob(yangi);
  };
 const delet = (index) =>{
  setKitob(kitob.filter((item, i)=> i !== index))
 }
 const ovqatlar = [
 { id:1, name:"Lavash", category:"Fast Food" },
 { id:2, name:"Burger", category:"Fast Food" },
 { id:3, name:"Osh", category:"Milliy" },
 { id:4, name:"Manti", category:"Milliy" }
]
const Uquvchilar = [
 { id:1, ism:"Isoq",  category:"Barchasi",yosh:20 },
 { id:2, ism:"Sardor",category:"Barchasi",yosh:12 },
 { id:3, ism:"Yusuf", category:"Faollar",yosh:18 },
 { id:4, ism:"Musammademin", category:"Faollar",yosh:23 },
 { id:5, ism:"aaass", category:"Bitirganlar",yosh:30 },
 { id:6, ism:"sad", category:"Bitirganlar",yosh:30 },
 { id:7, ism:"asad", category:"Bitirganlar",yosh:22 },
 { id:8, ism:"abs", category:"Faollar",yosh:26 },
 { id:9, ism:"sab", category:"Faollar",yosh:28 },
 { id:10, ism:"aws", category:"Faollar",yosh:27 }


]
const ovqat = filter === "Hammasi" ? ovqatlar : ovqatlar.filter((item) => item.category === filter);
const studen = student === "Barchasi"  ? Uquvchilar  : Uquvchilar.filter((item) => item.category === student);

  return (
    <>
    <div className="JOY">
      <input type="text" placeholder="Kitob nomi" value={nomi} onChange={(e) =>setNomi(e.target.value)} />
      <input type="text" placeholder=" muallif" value={muallif} onChange={(e) =>setMuallif(e.target.value)} />
     <button onClick={add}>Qushish</button>
     {kitob.map((item, index)=>(
      <div>
        <h3>📖{item.nomi}</h3>
        <h4>🙍‍♂️{item.muallif}</h4>
         <p>
            Status: {item.status ? "✅ O'qildi" : "❌ O'qilmadi"}
          </p>
         <button onClick={() => hanbut(index)}>
            {item.status ? "✅ O'qildi" : "❌Oqilmadi"}
          </button>
      <button style={{color:"red"}} onClick={() => delet(index)}>O'chirish</button>
<hr />
      </div>
     ))}
    </div><hr />

    <div className="aa">
   <h1>🍕  Restaurant Menu</h1>
  <button onClick={() => setFilter("Hammasi")}>Hammasi</button>
  <button onClick={() => setFilter("Fast Food")}>Fast Food</button>
  <button onClick={() => setFilter("Milliy")}>Milliy</button>
   {ovqat.map((item)=>( 
    <div className=" ovqatt">
      <h2>🥘{item.name}</h2>
      <h1>Kategoriya:{item.category}</h1>
      <button>Buyurtma berish</button>
    </div>
    
   ))}
   
   
    </div>
    <div className="aa">
   <h1>👨‍🎓 Student Manager</h1>
  <button onClick={() => setStudent("Barchasi")}>Barchasi</button>
  <button onClick={() => setStudent("Faollar")}>Faollar</button>
  <button onClick={() => setStudent("Bitirganlar")}>Bitirganlar</button>
   {studen.map((item)=>( 
    <div className=" ovqatt">
      <h2>👨‍🎓 {item.ism}</h2>
      <h1>Kategoriya:{item.category}</h1>
      <p>Yosh: {item.yosh}</p>
      <button>Buyurtma berish</button>
    </div>
    
   ))}
   
    </div>
    </>
  );
}

export default App;




