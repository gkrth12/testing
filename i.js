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
  var secondaryClasses = [
    { key:"9", label:"Class 9", sub:"Class 9 Important Questions", btn:"Explore →" },
    { key:"10", label:"Class 10", sub:"Class 10 / SEE Important Questions", btn:"Explore →" }
  ];

  var nebClasses = [
    { key:"11", label:"Class 11", sub:"NEB Class 11 Important Questions", btn:"Explore →" },
    { key:"12", label:"Class 12", sub:"NEB Class 12 Important Questions", btn:"Explore →" }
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

  /* No important questions added yet for any subject -> shows Coming Soon.
     Add entries here once real content is written, e.g.:
     "see-10-english": [
       { text:"Write a summary of the poem 'Weathers' by Thomas Hardy.", tag:"important" },
       { text:"Explain the use of passive voice with two examples.", tag:"most" }
     ]
     tag can be: "most" (Most Important), "important" (Important), "exam" (Exam Focus) */
  var questionBank = {};

  /* ---------------- STATE ---------------- */
  var state = {
    level:null, levelName:"",
    facultyKey:null, facultyName:"",
    classKey:null, className:"",
    subjectKey:null, subjectName:""
  };

  var container = document.getElementById('flowContainer');
  var breadcrumbEl = document.getElementById('breadcrumb');

  function resetTo(step){
    if(step === 'level'){ state = { level:null, levelName:"", facultyKey:null, facultyName:"", classKey:null, className:"", subjectKey:null, subjectName:"" }; }
    if(step === 'faculty'){ state.facultyKey=null; state.facultyName=""; state.classKey=null; state.className=""; state.subjectKey=null; state.subjectName=""; }
    if(step === 'class'){ state.classKey=null; state.className=""; state.subjectKey=null; state.subjectName=""; }
    if(step === 'subject'){ state.subjectKey=null; state.subjectName=""; }
    render();
  }

  /* ---------------- BREADCRUMB ---------------- */
  function renderBreadcrumb(){
    var parts = [];
    parts.push({ label:"Important Questions", action:function(){ resetTo('level'); } });
    if(state.levelName) parts.push({ label:state.levelName, action:function(){ resetTo(state.level==='neb' ? 'faculty' : 'class'); } });
    if(state.facultyName) parts.push({ label:state.facultyName, action:function(){ resetTo('class'); } });
    if(state.className) parts.push({ label:state.className, action:function(){ resetTo('subject'); } });
    if(state.subjectName) parts.push({ label:state.subjectName, action:null });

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

  /* ---------------- ROUTER ---------------- */
  function render(){
    renderBreadcrumb();
    container.innerHTML = "";

    if(!state.level){ renderLevelStep(); return; }
    if(state.level === 'neb' && !state.facultyKey){ renderFacultyStep(); return; }
    if(!state.classKey){ renderClassStep(); return; }
    if(!state.subjectKey){ renderSubjectStep(); return; }
    renderQuestionsStep();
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
      icon:"🎓", title:"Secondary Level", sub:"Class 9 & 10",
      desc:"Explore important subject-wise questions for Secondary Level and SEE preparation.",
      btn:"Explore Secondary →",
      onClick:function(){ state.level='see'; state.levelName='Secondary Level'; render(); }
    }));
    grid.appendChild(pickCard({
      icon:"📚", title:"+2 / NEB", sub:"Class 11 & 12",
      desc:"Explore important questions for NEB students by faculty, class and subject.",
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
    section.appendChild(heading('Select Faculty'));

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
    section.appendChild(heading('Select Class'));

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

  /* STEP: IMPORTANT QUESTIONS LIST */
  function renderQuestionsStep(){
    var section = document.createElement('div');
    section.className = 'flow-section';

    var key = state.level + '-' + (state.facultyKey?state.facultyKey+'-':'') + state.classKey + '-' + state.subjectKey;
    var questions = questionBank[key] || [];

    var intro = document.createElement('div');
    intro.className = 'subject-intro';

    var infoRows = [];
    infoRows.push(['Level', state.levelName]);
    if(state.level === 'neb'){
      infoRows.push(['Faculty', state.facultyName]);
    }
    infoRows.push(['Class', state.className.replace('Class ','')]);
    infoRows.push(['Subject', state.subjectName]);
    infoRows.push(['Type', 'Important Questions']);

    var infoHtml = '<div class="info-card">' + infoRows.map(function(r){
      return '<div class="info-row"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>';
    }).join('') + '</div>';

    intro.innerHTML =
      '<h2>'+state.className+' '+state.subjectName+'</h2>' +
      '<div class="subject-intro-sub">Important Questions</div>' +
      infoHtml;
    section.appendChild(intro);

    if(questions.length === 0){
      var empty = document.createElement('div');
      empty.className = 'paper-view';
      empty.innerHTML =
        '<div class="coming-soon-icon">⭐</div>' +
        '<div class="coming-soon-text">Coming Soon</div>' +
        '<div class="coming-soon-sub">Important questions for this subject have not been added yet. Please check back later.</div>';
      section.appendChild(empty);
      container.appendChild(section);
      return;
    }

    /* Category filter (only shown when more than one tag is present) */
    var tagLabels = { most:"⭐ Most Important", important:"📚 Important", exam:"🔄 Exam Focus" };
    var tagsPresent = Array.from(new Set(questions.map(function(q){ return q.tag || 'important'; })));

    var list = document.createElement('div');
    list.className = 'question-list';

    function renderList(filterTag){
      list.innerHTML = "";
      questions.forEach(function(q, i){
        var tag = q.tag || 'important';
        if(filterTag !== 'all' && tag !== filterTag) return;
        var card = document.createElement('div');
        card.className = 'question-card';
        card.innerHTML =
          '<div class="q-num">Question '+String(i+1).padStart(2,'0')+'</div>' +
          '<div class="q-text">'+q.text+'</div>' +
          '<span class="q-tag '+tag+'">'+tagLabels[tag]+'</span>';
        list.appendChild(card);
      });
    }

    if(tagsPresent.length > 1){
      var filterRow = document.createElement('div');
      filterRow.className = 'category-filter';
      var allOptions = ['all'].concat(tagsPresent);
      allOptions.forEach(function(t, i){
        var chip = document.createElement('button');
        chip.className = 'category-chip' + (i===0 ? ' active' : '');
        chip.textContent = t === 'all' ? 'All' : tagLabels[t];
        chip.addEventListener('click', function(){
          filterRow.querySelectorAll('.category-chip').forEach(function(c){ c.classList.remove('active'); });
          chip.classList.add('active');
          renderList(t);
        });
        filterRow.appendChild(chip);
      });
      section.appendChild(filterRow);
    }

    renderList('all');
    section.appendChild(list);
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