const subjects = [
    { key:"english", name:"English", icon:"📘" },
    { key:"nepali", name:"Nepali", icon:"📗" },
    { key:"math-compulsory", name:"Compulsory Math", icon:"🧮" },
    { key:"math-optional", name:"Optional Math", icon:"➗" },
    { key:"science", name:"Science", icon:"🔬" },
    { key:"social", name:"Social Studies", icon:"🌎" },
    { key:"health", name:"Health", icon:"❤️" }
  ];

  const subjectInfo = {
    english: { name:"English", subtitle:"Class 9 & 10 English Study Resources" },
    nepali: { name:"Nepali", subtitle:"Class 9 & 10 Nepali Study Resources" },
    "math-compulsory": { name:"Compulsory Math", subtitle:"Class 9 & 10 Mathematics Study Resources" },
    "math-optional": { name:"Optional Math", subtitle:"Class 9 & 10 Mathematics Study Resources" },
    science: { name:"Science", subtitle:"Class 9 & 10 Science Study Resources" },
    social: { name:"Social Studies", subtitle:"Class 9 & 10 Social Studies Resources" },
    health: { name:"Health", subtitle:"Class 9 & 10 Health Study Resources" }
  };

  let currentKey = "english";

  function renderTabs(){
    const row = document.getElementById("subjectRow");
    row.innerHTML = "";
    subjects.forEach(s=>{
      const btn = document.createElement("button");
      btn.className = "subject-btn" + (currentKey === s.key ? " active" : "");
      btn.innerHTML = `<span class="ic">${s.icon}</span> ${s.name}`;
      btn.addEventListener("click", ()=> selectSubject(s.key));
      row.appendChild(btn);
    });
  }

  function selectSubject(key){
    currentKey = key;
    const info = subjectInfo[key];
    document.getElementById("pageTitle").textContent = info.name;
    document.getElementById("pageSubtitle").textContent = info.subtitle;
    renderTabs();
    renderCards();
  }

  function renderCards(){
    const grid = document.getElementById("cardsGrid");
    const info = subjectInfo[currentKey];
    grid.innerHTML = `
      <div class="card notes">
        <div>
          <div class="card-icon">📘</div>
          <h3>${info.name} Notes</h3>
          <p>Chapter-wise notes, explanations, summaries and study materials for Class 9 & 10.</p>
        </div>
        <a class="link" href="#">View Notes →</a>
      </div>
      <div class="card model">
        <div>
          <div class="card-icon">📝</div>
          <h3>Model Question</h3>
          <p>Practice SEE model questions and prepare effectively for your examination.</p>
        </div>
        <a class="link" href="mq.html">View Model Questions →</a>
      </div>
      <div class="card previous">
        <div>
          <div class="card-icon">📄</div>
          <h3>Previous Year Question</h3>
          <p>Practice questions from previous years and understand important exam patterns.</p>
        </div>
        <a class="link" href="Pq.html">View Previous Questions →</a>
      </div>
      <div class="card important">
        <div>
          <div class="card-icon">⭐</div>
          <h3>Important Question</h3>
          <p>Practice important and frequently asked questions for better exam preparation.</p>
        </div>
        <a class="link" href="i.html">View Important Questions →</a>
      </div>`;
  }

  // mobile hamburger
  const menuBtn = document.getElementById("menuBtn");
  const mobileNav = document.getElementById("mobileNav");
  menuBtn.addEventListener("click", ()=> mobileNav.classList.toggle("show"));

  renderTabs();
  renderCards();