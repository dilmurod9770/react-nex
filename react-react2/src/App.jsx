
import './App.css'

function Greeting(props) {
  return (<div>
<h3>Salom, {props.name}!</h3>
  <h2>Yoshingiz:{props.age}</h2>
  </div>  
  )
}


function StudentCard({fullname,group,score}) {
  return(
    <div>
      <h3>Ismi: {fullname}</h3>
      <h3>Guruhi: {group}</h3>
      <h3>Ballari: {score}</h3>
    </div>
  )
}
function ProductList(props) {
  const { name, price } = props; 
  return (
    <li>
      {name}  ${price}
    </li>
  );
}

function StudentList({studentlar}) {
  return(
    <ul>
     {studentlar.map((students)=>(
      <li key={students.id}>
        {students.name} {students.ball} {students.ball >= 80 ? "✅ Passed" : "❌ Failed"}
      </li>
     ))}
    </ul>
  )
}

function  MovieCard({title, year}) {
  return(
    <div>
      <h3>Kino nomi:{title}</h3>
      <p>Yili:{year}-yil</p>
    </div>
  )
}

function GameCard({name, platform, completed}) {
  return(
  <div>
    <h3>O'yin: {name}</h3>
    <p> Platforma: {platform}</p>
     <p>Holat: {completed ? "✅Tugatilgan" :"❌Tugatilmagan"}</p>
  </div>
  )
}


function App() {
  const button1 = ()=>{
    alert("Button bosildi!")
  } 
  
   const button2 = ()=>{
    alert("Hammasi tugadi")
  } 
const fruits = [
  "Apple",
  "Banana",
  "Orange",
  "Kiwi",
  "Mango"
];
const products = [
  { id: 1, name: "Laptop", price: 900 },
  { id: 2, name: "Mouse", price: 20 },
  { id: 3, name: "Keyboard", price: 35 },
  { id: 4, name: "Monitor", price: 250 },
  { id: 5, name: "Telfon", price: 50 }
];
const students =[
     { id: 1, name: "Isoq", ball: 91 },
     { id: 2, name: "Yusuf", ball: 80 },
     { id: 3, name: "Muhammademin", ball: 75 },
     { id: 4, name: "Behruz", ball: 60 }
  ];
  const movies =[
     { id: 1, title: "....a", year: 2011 },
     { id: 2, title: "Urgimchak odam", year: 2000 },
     { id: 3, title: "Avatar", year: 2005},
    { id: 4,  title: "O'lmas", year: 2001}
  ];
const games = [
    { id: 1, name: "Fifa", platform: "PC", completed: true },
    { id: 2, name: "GTA ", platform: "PC", completed: true },
    { id: 3, name: "Konter", platform: "PC", completed: false },
    { id: 4, name: "PUBG Mobile", platform: "tel", completed: false },
  ];

  return(<div>
<Greeting name="Isoq" age={10}/>
 <Greeting name="Yusuf" age={12}/>
 <Greeting name="Muhammademin" age={13}/>
<h1>......................................................</h1>
<StudentCard fullname="Isoq" group="s1" score={50}/>
<StudentCard fullname="Isoq2" group="s1" score={60}/>
<StudentCard fullname="Yusuf" group="s2" score={75}/>
<StudentCard fullname="Yusuf2" group="s3" score={80}/>
<StudentCard fullname="Muhammademin" group="s4" score={90}/>
<h1>.......................................................</h1>
 <button onClick={button1}>Button</button>
<h1>.......................................................</h1>

<ul>
  {fruits.map((item, index) => {
    return <li key={index}>{index + 1}. {item}</li>
  })}
</ul>
<h1>.......................................................</h1>
<ul>
  {products.map((product)=>{
    return(
      <ProductList
       key={product.id} 
        name={product.name} 
        price={product.price} />
    )
  })}
</ul>
<h1>.......................................................</h1>
  <StudentList studentlar={students}/>
  <h1>.......................................................</h1>
    <h2>Kinolar</h2>
    {movies.map((movie)=>{
      return(
        <MovieCard key={movie.id}
        title={movie.title}
        year={movie.year}/>
      )
    })}
      <h1>.......................................................</h1>
     <h2> O'yinlar</h2>
     {games.map((game)=>{
      return(<GameCard
      key={game.id}
      name={game.name}
      platform={game.platform}
      completed={game.completed}/>)
     })}
     <h1>......................................................</h1>
     <button onClick={button2}>Button</button>
  </div>
  )
}


export default App
