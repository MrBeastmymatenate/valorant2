const agents = [
  {name:"Jett", img:"jett.png"},

  {name:"Phoenix", img:"phoenix.png"},

  {name:"Reyna", img:"reyna.png"},

  {name:"Raze", img:"raze.png"},

  {name:"Yoru", img:"yoru.png"},

  {name:"Neon", img:"neon.png"},

  {name:"Iso", img:"iso.png"},

  {name:"Sova", img:"sova.png"},

  {name:"Breach", img:"breach.png"},

  {name:"Skye", img:"skye.png"},

  {name:"KAY/O", img:"kayo.png"},

  {name:"Fade", img:"fade.png"},

  {name:"Gekko", img:"gekko.png"},

  {name:"Brimstone", img:"brimstone.png"},

  {name:"Omen", img:"omen.png"},

  {name:"Viper", img:"viper.png"},

  {name:"Astra", img:"astra.png"},

  {name:"Harbor", img:"harbor.png"},

  {name:"Clove", img:"clove.png"},

  {name:"Sage", img:"sage.png"},

  {name:"Cypher", img:"cypher.png"},

  {name:"Killjoy", img:"killjoy.png"},

  {name:"Chamber", img:"chamber.png"},

  {name:"Deadlock", img:"deadlock.png"},
  
  {name:"Vyse", img:"vyse.png"},

  {name:"Veto", img:"veto.png"},

  {name:"Waylay", img:"waylay.png"},

  {name:"Tejo", img:"tejo.png"}
];

const grid = document.getElementById("grid");
const answerImg = document.getElementById("answerImg");

let answer = null;


agents.forEach(agent => {
  const card = document.createElement("div");
  card.classList.add("card");

  const img = document.createElement("img");
  img.src = agent.img;

  card.appendChild(img);

  card.onclick = () => {

    if (!answer) {
      answer = agent;
      answerImg.src = agent.img;
      answerImg.style.display = "block";
      alert("เลือก " + agent.name + " เป็นคำตอบแล้ว!");
      return;
    }


    card.classList.toggle("dead");
  };

  grid.appendChild(card);
});