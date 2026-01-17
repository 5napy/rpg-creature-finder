const uInput = document.getElementById("search-input");

const fetchList = async () => {
  try {
    const url = "https://rpg-creature-api.freecodecamp.rocks/api/creatures";
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("Something went wrong");
    }
    const data = await res.json();
    renderCreatureList(data);
    return data;
  } catch (err) {
    console.error(err);
  }
};

const renderCreatureList = (creatures) => {
  const listContainer = document.getElementById("creatures-list");
  listContainer.innerHTML = ""; 

  creatures.forEach(creature => {
    const item = document.createElement("div");
  item.textContent = "#"+creature.id  + " " +creature.name;
    item.classList.add("creature-item");

    item.addEventListener("click", () => {
      uInput.value = creature.name;
      fetchCreature();
    });

    listContainer.appendChild(item);
  });
};

const fetchCreature = async () => {
  try {
    const value = uInput.value.trim();
    const url = `https://rpg-creature-api.freecodecamp.rocks/api/creature/${value}`;

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("Creature not found");
    }

    const data = await res.json();
    showCreature(data); // you’ll define this next
  } catch (err) {
    console.error(err);
    alert("Creature not found");
}
};

const showCreature = (data) => {
  const creatureName = document.getElementById("creature-name");
  const creatureId = document.getElementById("creature-id");
  const weight = document.getElementById("weight");
  const height = document.getElementById("height");
  const types = document.getElementById("types");
  const hp = document.getElementById("hp");
  const attack = document.getElementById("attack");
  const defense = document.getElementById("defense");
  const specialAttack = document.getElementById("special-attack");
  const specialDefense = document.getElementById("special-defense");
  const speed = document.getElementById("speed");
  const specialDescription = document.getElementById("special-description");  
  const specialName = document.getElementById("special-name");



  // Fill data
  creatureName.textContent = data.name;
  creatureId.textContent = `#${data.id}`;
  weight.textContent = `Weight: ${data.weight}`;
  height.textContent = `Height: ${data.height}`;
  types.innerHTML = `Types:<br>${data.types.map(t => t.name).join(", ")}`; //this is because it is an array of objects [{}]
  hp.textContent = `HP: ${data.stats.find(s => s.name === "hp").base_stat}`;
  attack.textContent = `Attack: ${data.stats.find(s => s.name === "attack").base_stat}`;
  defense.textContent = `Defense: ${data.stats.find(s => s.name === "defense").base_stat}`;
  specialAttack.textContent = `Sp. Attack: ${data.stats.find(s => s.name === "special-attack").base_stat}`;
  specialDefense.textContent = `Sp. Defense: ${data.stats.find(s => s.name === "special-defense").base_stat}`;
  speed.textContent = `Speed: ${data.stats.find(s => s.name === "speed").base_stat}`;
  specialDescription.textContent = `${data.special.description}`;
  specialName.innerHTML = `Special:<br>${data.special.name}`;

  /*
To avoid "undefined" errors I could use somethinglike:
hp.textContent = `HP: ${data.stats.find(s => s.name === "hp")?.base_stat || "N/A"}`;

  */
};

const searchBtn = document.getElementById("search-button");

searchBtn.addEventListener("click", fetchCreature);


// Needs to be on the input element and not the button because this is the element selected when typing
uInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    fetchCreature();
    console.log("enter key pressed");
  }
});

fetchList();
