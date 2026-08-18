document.addEventListener('DOMContentLoaded', function () {

  /* Mobile hamburger menu */
  var menuBtn = document.getElementById('menuBtn');
  var mobileNav = document.getElementById('mobileNav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () { mobileNav.classList.toggle('show'); });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { mobileNav.classList.remove('show'); });
    });
  }

  /* ---------------- DATA ---------------- */
  var years = [2082,2081,2080,2079,2078,2077,2076,2075,2074,2073,2072,2071,2070];

  var secondaryClasses = [
    { key:"9", label:"Class 9", sub:"Previous Year Questions", btn:"Explore Class 9 →" },
    { key:"10", label:"Class 10", sub:"SEE Previous Year Questions", btn:"Explore Class 10 →" }
  ];

  var nebClasses = [
    { key:"11", label:"Class 11", sub:"NEB Class 11 Previous Year Questions", btn:"Explore Class 11 →" },
    { key:"12", label:"Class 12", sub:"NEB Class 12 Previous Year Questions", btn:"Explore Class 12 →" }
  ];

  var faculties = [
    { key:"science", name:"Science", icon:"🔬", sub:"Science Faculty" },
    { key:"commerce", name:"Commerce", icon:"📊", sub:"Commerce Faculty" },
    { key:"education", name:"Education", icon:"🎓", sub:"Education Faculty" }
  ];

  var secondarySubjects = [
    { key:"english", name:"English", icon:"📘" },
    { key:"nepali", name:"Nepali", icon:"📗" },
    { key:"math", name:"Math", icon:"🧮", dropdown:[
        { key:"computer-math", name:"C Math" },
        { key:"optional-math", name:"Opt Math" }
      ]
    },
    { key:"science", name:"Science", icon:"🔬" },
    { key:"social", name:"Social Studies", icon:"🌎" },
    { key:"health", name:"Health", icon:"❤️" }
  ];

  /* +2 subject structure per faculty */
  var facultySubjects = {
    science: {
      compulsory: ["Nepali","English","Social"],
      optional: ["Physics","Biology","Chemistry","Mathematics"]
    },
    commerce: {
      flat: ["Nepali","English","Social","Accountancy","Economics","Business Studies"]
    },
    education: {
      compulsory: ["English","Nepali","Social"],
      optional: ["Physics","Chemistry","Biology","Mathematics","Accountancy","Economics","Business Studies"]
    }
  };

  /* No question papers uploaded yet -> everything is Coming Soon.
     Add keys here like "see-10-english-2082": "https://.../file.pdf" once a real PDF is uploaded. */
  var availablePapers = {};

  /* ---------------- STATE ---------------- */
  var state = {
    level:null, levelName:"",
    facultyKey:null, facultyName:"",
    classKey:null, className:"",
    subjectKey:null, subjectName:"",
    year:null
  };

  var container = document.getElementById('flowContainer');
  var breadcrumbEl = document.getElementById('breadcrumb');

  function resetTo(step){
    if(step === 'level'){ state = { level:null, levelName:"", facultyKey:null, facultyName:"", classKey:null, className:"", subjectKey:null, subjectName:"", year:null }; }
    if(step === 'faculty'){ state.facultyKey=null; state.facultyName=""; state.classKey=null; state.className=""; state.subjectKey=null; state.subjectName=""; state.year=null; }
    if(step === 'class'){ state.classKey=null; state.className=""; state.subjectKey=null; state.subjectName=""; state.year=null; }
    if(step === 'subject'){ state.subjectKey=null; state.subjectName=""; state.year=null; }
    if(step === 'year'){ state.year=null; }
    render();
  }

  /* ---------------- BREADCRUMB ---------------- */
  function renderBreadcrumb(){
    var parts = [];
    parts.push({ label:"Previous Year Questions", action:function(){ resetTo('level'); } });
    if(state.levelName) parts.push({ label:state.levelName, action:function(){ resetTo(state.level==='neb' ? 'faculty' : 'class'); } });
    if(state.facultyName) parts.push({ label:state.facultyName, action:function(){ resetTo('class'); } });
    if(state.className) parts.push({ label:state.className, action:function(){ resetTo('subject'); } });
    if(state.subjectName) parts.push({ label:state.subjectName, action:function(){ resetTo('year'); } });
    if(state.year) parts.push({ label:state.year, action:null });

    breadcrumbEl.innerHTML = "";
    parts.forEach(function(p, i){
      if(i > 0){
        var sep = document.createElement('span');
        sep.className = 'sep'; sep.textContent = '→';
        breadcrumbEl.appendChild(sep);
      }
      if(p.action){
        var btn = document.createElement('button');
        btn.textContent = p.label;
        btn.addEventListener('click', p.action);
        breadcrumbEl.appendChild(btn);
      } else {
        var span = document.createElement('span');
        span.className = 'current';
        span.textContent = p.label;
        breadcrumbEl.appendChild(span);
      }
    });
  }

  /* ---------------- RENDER ROUTER ---------------- */
  function render(){
    renderBreadcrumb();
    container.innerHTML = "";

    if(!state.level){ renderLevelStep(); return; }
    if(state.level === 'neb' && !state.facultyKey){ renderFacultyStep(); return; }
    if(!state.classKey){ renderClassStep(); return; }
    if(!state.subjectKey){ renderSubjectStep(); return; }
    if(!state.year){ renderYearStep(); return; }
    renderPaperStep();
  }

  function heading(text, sub){
    var wrap = document.createElement('div');
    var h = document.createElement('div');
    h.className = 'flow-heading';
    h.textContent = text;
    wrap.appendChild(h);
    if(sub){
      var s = document.createElement('div');
      s.style.textAlign = 'center';
      s.style.color = 'var(--text-muted)';
      s.style.fontSize = '13.5px';
      s.style.marginTop = '-12px';
      s.style.marginBottom = '20px';
      s.textContent = sub;
      wrap.appendChild(s);
    }
    return wrap;
  }

  /* STEP: LEVEL */
  function renderLevelStep(){
    var section = document.createElement('div');
    section.className = 'flow-section';
    section.appendChild(heading('Choose Your Level'));

    var grid = document.createElement('div');
    grid.className = 'pick-grid-2';

    grid.appendChild(pickCard({
      icon:"🎓", title:"Secondary Level", sub:"SEE / Class 9 & 10",
      desc:"Find previous year questions for Class 9 and Class 10, including SEE examination resources.",
      btn:"Explore Secondary →",
      onClick:function(){ state.level='see'; state.levelName='Secondary'; render(); }
    }));
    grid.appendChild(pickCard({
      icon:"📚", title:"+2 / NEB", sub:"Class 11 & 12",
      desc:"Find NEB previous year questions organized by faculty, class, subject and examination year.",
      btn:"Explore +2 / NEB →",
      onClick:function(){ state.level='neb'; state.levelName='+2 / NEB'; render(); }
    }));

    section.appendChild(grid);
    container.appendChild(section);
  }

  /* STEP: FACULTY (NEB only) */
  function renderFacultyStep(){
    var section = document.createElement('div');
    section.className = 'flow-section';
    section.appendChild(heading('+2 / NEB Previous Year Questions', 'Select a faculty'));

    var grid = document.createElement('div');
    grid.className = 'pick-grid-2';
    grid.style.maxWidth = '900px';
    grid.style.gridTemplateColumns = 'repeat(3, 1fr)';

    faculties.forEach(function(f){
      grid.appendChild(pickCard({
        icon:f.icon, title:f.name, sub:f.sub, desc:"", btn:"Explore "+f.name+" →",
        onClick:function(){ state.facultyKey=f.key; state.facultyName=f.name; render(); }
      }));
    });

    section.appendChild(grid);
    container.appendChild(section);
  }

  /* STEP: CLASS */
  function renderClassStep(){
    var section = document.createElement('div');
    section.className = 'flow-section';
    var subLabel = state.level==='neb' ? (state.facultyName+' — Select Class') : 'Select your class';
    section.appendChild(heading('Select Class', subLabel));

    var grid = document.createElement('div');
    grid.className = 'pick-grid-2';

    var list = state.level==='see' ? secondaryClasses : nebClasses;
    list.forEach(function(c){
      grid.appendChild(pickCard({
        icon:"📖", title:c.label, sub:"", desc:c.sub, btn:c.btn,
        onClick:function(){ state.classKey=c.key; state.className=c.label; render(); }
      }));
    });

    section.appendChild(grid);
    container.appendChild(section);
  }

  /* STEP: SUBJECT */
  function renderSubjectStep(){
    var section = document.createElement('div');
    section.className = 'flow-section';
    section.appendChild(heading('Select Subject'));

    if(state.level === 'see'){
      var grid = document.createElement('div');
      grid.className = 'subject-grid';
      appendSubjectButtons(grid, secondarySubjects);
      section.appendChild(grid);
    } else {
      var data = facultySubjects[state.facultyKey];
      if(data.flat){
        var g = document.createElement('div');
        g.className = 'subject-grid';
        appendSubjectButtons(g, data.flat.map(function(n){ return { key:n.toLowerCase().replace(/\s+/g,'-'), name:n, icon:"📄" }; }));
        section.appendChild(g);
      } else {
        var compWrap = document.createElement('div');
        compWrap.className = 'subject-group';
        var compLabel = document.createElement('div');
        compLabel.className = 'subject-group-label';
        compLabel.textContent = 'Compulsory Subjects';
        var compGrid = document.createElement('div');
        compGrid.className = 'subject-grid';
        appendSubjectButtons(compGrid, data.compulsory.map(function(n){ return { key:n.toLowerCase().replace(/\s+/g,'-'), name:n, icon:"📄" }; }));
        compWrap.appendChild(compLabel); compWrap.appendChild(compGrid);
        section.appendChild(compWrap);

        var optWrap = document.createElement('div');
        optWrap.className = 'subject-group';
        var optLabel = document.createElement('div');
        optLabel.className = 'subject-group-label';
        optLabel.textContent = 'Optional Subjects';
        var optGrid = document.createElement('div');
        optGrid.className = 'subject-grid';
        appendSubjectButtons(optGrid, data.optional.map(function(n){ return { key:n.toLowerCase().replace(/\s+/g,'-'), name:n, icon:"📄" }; }));
        optWrap.appendChild(optLabel); optWrap.appendChild(optGrid);
        section.appendChild(optWrap);
      }
    }

    container.appendChild(section);

    document.addEventListener('click', function(){
      document.querySelectorAll('.dropdown-menu').forEach(function(m){ m.classList.remove('show'); });
    }, { once:true });
  }

  function appendSubjectButtons(grid, subjects){
    subjects.forEach(function(s){
      if(s.dropdown){
        var wrap = document.createElement('div');
        wrap.className = 'dropdown-wrap';
        var btn = document.createElement('button');
        btn.className = 'subject-btn dropdown-parent';
        btn.innerHTML = '<span>'+s.icon+'</span> '+s.name+' <span class="caret">▾</span>';
        var menu = document.createElement('div');
        menu.className = 'dropdown-menu';
        s.dropdown.forEach(function(d){
          var item = document.createElement('button');
          item.textContent = d.name;
          item.addEventListener('click', function(e){
            e.stopPropagation();
            state.subjectKey = d.key; state.subjectName = d.name; render();
          });
          menu.appendChild(item);
        });
        btn.addEventListener('click', function(e){
          e.stopPropagation();
          document.querySelectorAll('.dropdown-menu').forEach(function(m){ if(m!==menu) m.classList.remove('show'); });
          menu.classList.toggle('show');
        });
        wrap.appendChild(btn); wrap.appendChild(menu);
        grid.appendChild(wrap);
      } else {
        var b = document.createElement('button');
        b.className = 'subject-btn';
        b.innerHTML = '<span>'+s.icon+'</span> '+s.name;
        b.addEventListener('click', function(){
          state.subjectKey = s.key; state.subjectName = s.name; render();
        });
        grid.appendChild(b);
      }
    });
  }

  /* STEP: YEAR */
  function renderYearStep(){
    var section = document.createElement('div');
    section.className = 'flow-section';
    section.appendChild(heading('Select Examination Year', 'Choose a year to view the previous examination question.'));

    var grid = document.createElement('div');
    grid.className = 'year-grid';

    years.forEach(function(y){
      var card = document.createElement('div');
      card.className = 'year-card';
      card.innerHTML =
        '<div class="year-num">'+y+'</div>' +
        '<div class="year-label">Previous Question</div>' +
        '<div class="year-btn">View Question →</div>';
      card.style.cursor = 'pointer';
      card.addEventListener('click', function(){ state.year = y; render(); });
      grid.appendChild(card);
    });

    section.appendChild(grid);
    container.appendChild(section);
  }

  /* STEP: PAPER VIEW */
  function renderPaperStep(){
    var section = document.createElement('div');
    section.className = 'flow-section';

    var key = state.level + '-' + (state.facultyKey?state.facultyKey+'-':'') + state.classKey + '-' + state.subjectKey + '-' + state.year;
    var isAvailable = !!availablePapers[key];

    var box = document.createElement('div');
    box.className = 'paper-view';

    var infoRows = [];
    if(state.level === 'neb'){
      infoRows.push(['Faculty', state.facultyName]);
    } else {
      infoRows.push(['Level', 'Secondary']);
    }
    infoRows.push(['Class', state.className.replace('Class ','')]);
    infoRows.push(['Subject', state.subjectName]);
    infoRows.push(['Year', state.year]);
    infoRows.push(['Type', 'Previous Year Question']);

    var infoHtml = '<div class="info-card">' + infoRows.map(function(r){
      return '<div class="info-row"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>';
    }).join('') + '</div>';

    var titlePrefix = state.className + ' ' + state.subjectName;

    if(isAvailable){
      box.innerHTML =
        '<h2>'+titlePrefix+' — '+state.year+'</h2>' +
        infoHtml +
        '<a class="pick-btn" href="'+availablePapers[key]+'" target="_blank" rel="noopener">View PDF →</a> ' +
        '<a class="pick-btn" href="'+availablePapers[key]+'" download>Download PDF →</a>';
    } else {
      box.innerHTML =
        '<h2>'+titlePrefix+' — '+state.year+'</h2>' +
        infoHtml +
        '<div class="coming-soon-icon">📄</div>' +
        '<div class="coming-soon-text">Coming Soon</div>' +
        '<div class="coming-soon-sub">The question paper for this year has not been uploaded yet. Please check back later.</div>';
    }

    section.appendChild(box);
    container.appendChild(section);
  }

  /* helper to build a pick-card */
  function pickCard(opts){
    var card = document.createElement('div');
    card.className = 'pick-card';
    var subHtml = opts.sub ? '<div class="pick-sub">'+opts.sub+'</div>' : '';
    var descHtml = opts.desc ? '<p>'+opts.desc+'</p>' : '';
    card.innerHTML =
      '<div class="pick-icon">'+opts.icon+'</div>' +
      '<h3>'+opts.title+'</h3>' + subHtml + descHtml +
      '<div class="pick-btn">'+opts.btn+'</div>';
    card.addEventListener('click', opts.onClick);
    return card;
  }

  render();
});