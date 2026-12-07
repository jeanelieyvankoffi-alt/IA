const assistants = [
 {id:"chatgpt",name:"ChatGPT",category:"conversation",label:"Conversation",description:"Discutez, apprenez, rédigez et donnez vie à vos idées.",url:"https://chatgpt.com/",logo:"openai",color:"10A37F",bg:"#E4F7F0",brand:"#10A37F"},
 {id:"gemini",name:"Google Gemini",category:"creation",label:"Création",description:"Explorez les idées et travaillez avec du texte et des contenus.",url:"https://gemini.google.com/",logo:"googlegemini",color:"4285F4",bg:"#E9EFFF",brand:"#4285F4"},
 {id:"claude",name:"Claude",category:"conversation",label:"Conversation",description:"Un assistant pour réfléchir, écrire et analyser en profondeur.",url:"https://claude.ai/",logo:"anthropic",color:"D97757",bg:"#F9EEE6",brand:"#D97757"},
 {id:"copilot",name:"Microsoft Copilot",category:"productivite",label:"Productivité",description:"Un assistant pour vous aider dans vos tâches et vos projets.",url:"https://copilot.microsoft.com/",logo:"microsoftcopilot",color:"2476D2",bg:"#E9F3FF",brand:"#2476D2"},
 {id:"perplexity",name:"Perplexity",category:"recherche",label:"Recherche",description:"Explorez le web et obtenez des réponses accompagnées de sources.",url:"https://www.perplexity.ai/",logo:"perplexity",color:"168C8C",bg:"#E4F6F5",brand:"#168C8C"},
 {id:"deepseek",name:"DeepSeek",category:"conversation",label:"Conversation",description:"Discutez et explorez des sujets avec un assistant polyvalent.",url:"https://chat.deepseek.com/",logo:"deepseek",color:"326BD5",bg:"#E8EFFF",brand:"#326BD5"},
 {id:"mistral",name:"Le Chat — Mistral",category:"productivite",label:"Productivité",description:"Un assistant conversationnel développé par Mistral AI.",url:"https://chat.mistral.ai/",logo:"mistral",color:"D77A37",bg:"#FFF0E6",brand:"#D77A37"},
 {id:"grok",name:"Grok",category:"recherche",label:"Recherche",description:"Un assistant IA pour explorer des questions et des actualités.",url:"https://grok.com/",logo:"x",color:"20242D",bg:"#ECECF0",brand:"#20242D"}
];
const grid=document.getElementById("aiGrid"),searchInput=document.getElementById("searchInput"),emptyState=document.getElementById("emptyState"),filterButtons=[...document.querySelectorAll(".filter-chip")];
let activeFilter="all",favorites=[];
try{favorites=JSON.parse(localStorage.getItem("iahub-favorites")||"[]")}catch{favorites=[]}
function logoUrl(item) {
    const logos = {
        chatgpt: "openai",
        gemini: "googlegemini",
        claude: "anthropic",
        copilot: "microsoftcopilot",
        perplexity: "perplexity",
        deepseek: "deepseek",
        mistral: "mistralai",
        grok: "grok"
    };

    const logo = logos[item.id];

    if (!logo) return "";

    return `https://cdn.simpleicons.org/${logo}/${item.color}`;
}
function renderCards(){
 const query=searchInput.value.trim().toLocaleLowerCase("fr");
 const list=assistants.filter(item=>(activeFilter==="all"||(activeFilter==="favoris"?favorites.includes(item.id):item.category===activeFilter))&&`${item.name} ${item.description} ${item.label}`.toLocaleLowerCase("fr").includes(query));
 grid.innerHTML=list.map(item=>`
 <article class="ai-card" style="--brand:${item.brand};--logo-bg:${item.bg}">
  <div class="card-top"><div class="ai-logo"><img src="${logoUrl(item)}" alt="Logo ${item.name}" loading="lazy" onerror="this.style.display='none';this.parentElement.textContent='${item.name.slice(0,1)}'"></div>
  <button class="favorite-btn ${favorites.includes(item.id)?"is-favorite":""}" data-favorite="${item.id}" aria-label="${favorites.includes(item.id)?"Retirer des favoris":"Ajouter aux favoris"}" aria-pressed="${favorites.includes(item.id)}">${favorites.includes(item.id)?"♥":"♡"}</button></div>
  <div class="card-category">${item.label}</div><h3>${item.name}</h3><p>${item.description}</p>
  <div class="card-footer"><span class="official-label">Site officiel</span><a class="launch-link" href="${item.url}" target="_blank" rel="noopener noreferrer">Accéder à l'IA <span>↗</span></a></div>
 </article>`).join("");
 emptyState.hidden=list.length!==0;grid.hidden=list.length===0;
 document.getElementById("totalCount").textContent=assistants.length;document.getElementById("allCount").textContent=assistants.length;
}
filterButtons.forEach(button=>button.addEventListener("click",()=>{filterButtons.forEach(b=>b.classList.toggle("selected",b===button));activeFilter=button.dataset.filter;renderCards()}));
grid.addEventListener("click",event=>{const button=event.target.closest("[data-favorite]");if(!button)return;const id=button.dataset.favorite;favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];try{localStorage.setItem("iahub-favorites",JSON.stringify(favorites))}catch{}renderCards()});
searchInput.addEventListener("input",renderCards);
document.getElementById("resetSearch").addEventListener("click",()=>{searchInput.value="";activeFilter="all";filterButtons.forEach(b=>b.classList.toggle("selected",b.dataset.filter==="all"));renderCards()});
document.addEventListener("keydown",event=>{if(event.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){event.preventDefault();searchInput.focus()}if(event.key==="Escape")searchInput.blur()});
document.getElementById("year").textContent=new Date().getFullYear();
const sidebar=document.getElementById("sidebar"),overlay=document.getElementById("overlay"),menuToggle=document.getElementById("menuToggle");
function closeMenu(){sidebar.classList.remove("open");overlay.classList.remove("show");menuToggle.setAttribute("aria-expanded","false")}
menuToggle.addEventListener("click",()=>{const open=sidebar.classList.toggle("open");overlay.classList.toggle("show",open);menuToggle.setAttribute("aria-expanded",String(open))});
overlay.addEventListener("click",closeMenu);
document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",()=>{document.querySelectorAll(".nav-link").forEach(item=>item.classList.toggle("active",item===link));closeMenu()}));
document.getElementById("showFavorites").addEventListener("click",()=>{activeFilter="favoris";filterButtons.forEach(b=>b.classList.remove("selected"));renderCards();document.getElementById("catalogue").scrollIntoView({behavior:"smooth"})});
renderCards();
