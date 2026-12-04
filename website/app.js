(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const page = $("#pageContent");
  const nav = $("#courseNav");
  const params = new URLSearchParams(location.search);
  let course = null;
  let units = [];
  let currentPath = "";
  let completed = new Set();
  let notes = {};
  let checklists = {};
  let lastOpenedPath = "";
  let tocObserver = null;
  let isLessonView = false;
  let saveTimer = null;
  let firstRender = true;
  let lessonSearch = new Map();
  let searchIndexLoaded = false;

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const slugNum = item => String(item.number ?? item.id ?? "").replace(/[^0-9]/g,"").padStart(2,"0");

  /* ---------- storage helpers ---------- */
  const progressKey = () => "kamama-course-progress:" + (course?.repo || "course");
  const notesKey = () => "kamama-lesson-notes:" + (course?.repo || "course");
  const checkKey = () => "kamama-lesson-checklist:" + (course?.repo || "course");
  const lastKey = () => "kamama-last-opened:" + (course?.repo || "course");
  const profileKey = "kamama-learner-profile";
  const themeKey = "kamama-portal-theme";

  function readProgress() {
    try { completed = new Set(JSON.parse(localStorage.getItem(progressKey()) || "[]")); }
    catch { completed = new Set(); }
  }
  function saveProgress() {
    try { localStorage.setItem(progressKey(), JSON.stringify([...completed])); } catch {}
    updateProgress();
  }
  function readNotes() {
    try { notes = JSON.parse(localStorage.getItem(notesKey()) || "{}") || {}; } catch { notes = {}; }
  }
  function readChecklists() {
    try { checklists = JSON.parse(localStorage.getItem(checkKey()) || "{}") || {}; } catch { checklists = {}; }
  }
  function readLast() {
    try { lastOpenedPath = localStorage.getItem(lastKey()) || ""; } catch { lastOpenedPath = ""; }
  }
  function saveLast(path) {
    lastOpenedPath = path || "";
    try { if (path) localStorage.setItem(lastKey(), path); else localStorage.removeItem(lastKey()); } catch {}
  }
  function learnerName() {
    try { return (JSON.parse(localStorage.getItem(profileKey) || "{}") || {}).name || ""; } catch { return ""; }
  }
  function setLearnerName(name) {
    try { localStorage.setItem(profileKey, JSON.stringify({ name: String(name || "").slice(0, 80) })); } catch {}
  }

  /* ---------- theme ---------- */
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    const btn = $("#themeToggle");
    const icon = $("#themeIcon");
    if (btn) {
      btn.setAttribute("aria-pressed", String(t === "dark"));
      btn.setAttribute("aria-label", "Switch to " + (t === "dark" ? "light" : "dark") + " theme");
    }
    if (icon) icon.textContent = t === "dark" ? "\u2600" : "\u263E";
  }
  function initTheme() {
    let t = null;
    try { t = localStorage.getItem(themeKey); } catch {}
    if (t !== "dark" && t !== "light") {
      t = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    applyTheme(t);
  }
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem(themeKey, next); } catch {}
    applyTheme(next);
  }

  /* ---------- progress ---------- */
  function updateProgress() {
    const total = units.length || 0;
    const done = units.filter(u => completed.has(u.path)).length;
    const pct = total ? Math.round(done / total * 100) : 0;
    const p = $("#sidebarProgress"), b = $("#sidebarProgressBar"), t = $("#sidebarProgressText");
    if (p) p.textContent = pct + "%";
    if (b) b.style.width = pct + "%";
    if (t) t.textContent = done + " of " + total + " lessons completed";
  }
  const flatten = stages => (stages || []).flatMap(s => (s.modules || []).map((u,i) => ({...u, stage:s, number:u.number || i+1})));
  function rawUrl(path) {
    return "https://raw.githubusercontent.com/" + course.owner + "/" + course.repo + "/main/" + path.split("/").map(encodeURIComponent).join("/");
  }
  function githubUrl(path) {
    return "https://github.com/" + course.owner + "/" + course.repo + "/blob/main/" + path.split("/").map(encodeURIComponent).join("/");
  }
  function setUrl(path) {
    const url = new URL(location.href);
    if (path) url.searchParams.set("lesson", path); else url.searchParams.delete("lesson");
    history.pushState({path}, "", url);
  }
  function stageFor(path) { return units.find(u => u.path === path)?.stage; }
  function titleFromPath(path) {
    const last = String(path || "").split("/").pop().replace(/\.md$/i, "");
    const words = last.replace(/[-_]+/g, " ").trim();
    return words ? words.charAt(0).toUpperCase() + words.slice(1) : "Course document";
  }
  function searchSnippet(text, query) {
    const content=String(text||"").replace(/\s+/g," ").trim();
    const at=content.toLowerCase().indexOf(query.toLowerCase());
    if(at<0)return "";
    const start=Math.max(0,at-70), end=Math.min(content.length,at+query.length+110);
    return (start?"\u2026":"")+content.slice(start,end)+(end<content.length?"\u2026":"");
  }

  function focusMain() {
    if (firstRender) { firstRender = false; return; }
    page.focus({preventScroll:true});
  }

  /* ---------- sidebar nav ---------- */
  function renderNav() {
    nav.innerHTML = (course.stages || []).map((stage,si) => {
      const items = (stage.modules || []).map((u,i) => {
        const done = completed.has(u.path);
        const active = currentPath === u.path;
        const n = u.number || (si*10+i+1);
        return '<button class="nav-item '+(active?'active':'')+'" data-path="'+esc(u.path)+'" title="'+esc(u.title)+'"'+(active?' aria-current="true"':'')+'><span class="unit-num">'+esc(String(n).padStart(2,"0"))+'</span><span class="unit-name">'+esc(u.title)+'</span>'+(done?'<span class="done-mark" title="Completed">&#10003;</span>':'')+'</button>';
      }).join("");
      return '<div class="nav-stage"><div class="nav-stage-title">'+esc(stage.title)+'</div><div class="nav-stage-list">'+items+'</div></div>';
    }).join("");
    updateProgress();
  }
  function openSidebar(open) {
    $("#sidebar").classList.toggle("open",open);
    $("#sidebarScrim").classList.toggle("show",open);
    const m = $("#menuToggle");
    m.setAttribute("aria-expanded",String(open));
    m.setAttribute("aria-label", open ? "Close course navigation" : "Open course navigation");
  }
  function header(title) {
    $("#crumbCurrent").textContent = title || "Overview";
    document.title = (title ? title + " | " : "") + (course?.title || "Course portal");
  }

  /* ---------- home ---------- */
  function stageCard(stage,index) {
    const done = (stage.modules||[]).filter(u=>completed.has(u.path)).length;
    const count = (stage.modules||[]).length;
    const first = stage.modules?.[0];
    return '<article class="stage-card"><div class="stage-top"><span class="stage-label">STAGE '+String(index+1).padStart(2,"0")+'</span><span class="stage-period">'+esc(stage.period||"Self-paced")+'</span></div><h3>'+esc(stage.title)+'</h3><p>'+esc(stage.summary||"Build the concepts and practical skills in this part of the course.")+'</p><div class="stage-progress" aria-hidden="true"><span style="width:'+(count?Math.round(done/count*100):0)+'%"></span></div><div class="stage-meta"><span>'+count+' lessons &middot; '+done+' completed</span><button class="stage-open" data-path="'+esc(first?.path||"")+'">Open stage &rarr;</button></div></article>';
  }
  function renderHome() {
    currentPath = "";
    isLessonView = false;
    destroyToc();
    header("Overview");
    renderNav();
    const stats = (course.stats||[]).map(s=>'<div class="metric-card"><strong>'+esc(s.value)+'</strong><span>'+esc(s.label)+'</span></div>').join("");
    const tracks = (course.tracks||[]).map((t,i)=>'<div class="track-row"><span class="track-mark">'+esc(t.mark||String(i+1))+'</span><div><strong>'+esc(t.title)+'</strong><span>'+esc(t.description||"")+'</span></div></div>').join("");
    const stages = (course.stages||[]).map(stageCard).join("");
    const resources = (course.resources||[]).map((r,i)=>'<a class="resource-card" href="#" data-path="'+esc(r.path)+'"><span class="resource-number">'+String(i+1).padStart(2,"0")+'</span><strong>'+esc(r.title)+'</strong><span>'+esc(r.description||"Open course reference")+'</span></a>').join("");
    const featured = course.featured ? '<div class="featured-grid"><article class="feature-card primary-feature"><div class="section-kicker">BUILD SOMETHING REAL</div><h3>'+esc(course.featured.title)+'</h3><p>'+esc(course.featured.description)+'</p><button class="button primary" data-path="'+esc(course.featured.path)+'">Open project brief &rarr;</button></article><article class="feature-card"><div class="section-kicker">HOW TO LEARN</div><h3>Read &middot; Practise &middot; Explain</h3><p>'+esc(course.learningModel||"Work through the lesson, complete the practical exercise, check your results and explain the decisions behind your work.")+'</p><div class="callout">Your progress, checklist and notes are stored locally in this browser and never sent anywhere. Open <strong>My learning record</strong> to back them up or print a report.</div></article></div>' : "";
    const first = units[0];
    const last = [...units].reverse().find(u=>completed.has(u.path));
    const resume = lastOpenedPath && units.some(u=>u.path===lastOpenedPath) ? lastOpenedPath : (last?.path || first?.path || "");
    const started = completed.size > 0 || lastOpenedPath;
    const ctaLabel = started ? "Continue learning" : "Start learning";
    page.innerHTML = '<section class="hero"><div class="hero-copy"><p class="eyebrow">'+esc(course.eyebrow||"OPEN COURSE &middot; SELF-PACED")+'</p><h1>'+esc(course.heroTitle||course.title)+'</h1><p class="hero-lead">'+esc(course.description)+'</p><div class="hero-actions"><button class="button primary" data-path="'+esc(resume)+'">'+ctaLabel+' <span aria-hidden="true">&rarr;</span></button><a class="button ghost" href="'+esc(course.repoUrl)+'" target="_blank" rel="noopener">Explore course files &#8599;</a></div></div><div class="hero-panel"><p class="panel-kicker">THE LEARNING MODEL</p><h2>'+esc(course.panelTitle||"A structured path from concepts to applied work")+'</h2>'+tracks+'<p class="panel-note">'+esc(course.panelNote||"Learn with practical examples, build evidence and keep your work reproducible.")+'</p></div></section><div class="metric-grid">'+stats+'</div><div class="section-head"><div><p class="section-kicker">THE CURRICULUM</p><h2>Your learning pathway</h2></div><p>Follow the stages in order or use search to jump to a topic. Each lesson opens the original teaching material alongside its source file.</p></div><div class="stage-grid">'+stages+'</div>'+featured+'<div class="section-head"><div><p class="section-kicker">COURSE LIBRARY</p><h2>Guides and resources</h2></div></div><div class="resource-grid">'+resources+'</div><div class="callout">Learning progress is browser-local. To keep a permanent record, download a backup from <strong>My learning record</strong>, update the progress tracker in the repository, or save your completed notebooks and project work to your own fork.</div>';
    focusMain();
  }
  function renderSearch(query) {
    const q=query.trim().toLowerCase();
    const found=units.map(u=>{
      const indexed=lessonSearch.get(u.path)||"";
      const metadata=(u.title+" "+(u.summary||"")+" "+(u.stage?.title||"")).toLowerCase();
      const match=metadata.includes(q)||indexed.toLowerCase().includes(q);
      return match?{...u,snippet:searchSnippet(indexed,q)}:null;
    }).filter(Boolean);
    currentPath="";
    isLessonView = false;
    destroyToc();
    header("Search results");
    renderNav();
    const status=$("#searchStatus");
    if (status) status.textContent = found.length + " result" + (found.length===1?"":"s") + " for \u201C" + query.trim() + "\u201D";
    const searchNote=searchIndexLoaded?"Search includes lesson content, titles, and summaries.":"The lesson text index could not be loaded; results use titles and summaries only.";
    page.innerHTML='<div class="section-head"><div><p class="section-kicker">COURSE SEARCH</p><h2>Results for &ldquo;'+esc(query)+'&rdquo;</h2></div><p>'+found.length+' matching lessons found. '+esc(searchNote)+'</p></div>'+(found.length?'<div class="search-results">'+found.map(u=>'<a href="#" class="search-result" data-path="'+esc(u.path)+'"><div><strong>'+esc(u.title)+'</strong><p>'+esc(u.stage.title)+' &middot; '+esc(u.snippet||u.summary||"Open lesson")+'</p></div><small>Open lesson &rarr;</small></a>').join("")+'</div>':'<div class="empty-state">No lessons match that search. Try a broader topic such as &ldquo;data&rdquo;, &ldquo;model&rdquo;, &ldquo;automation&rdquo; or &ldquo;statistics&rdquo;.</div>');
  }

  /* ---------- article rendering ---------- */
  function slugify(text) {
    return String(text).toLowerCase().trim().replace(/[^a-z0-9\s-]/g,"").replace(/\s+/g,"-").replace(/-+/g,"-").slice(0,60);
  }
  function destroyToc() {
    if (tocObserver) { tocObserver.disconnect(); tocObserver = null; }
  }
  function assignHeadingIds(article) {
    const used = new Set();
    article.querySelectorAll("h2").forEach((h,i) => {
      let base = slugify(h.textContent) || ("section-" + (i+1));
      let id = base, n = 2;
      while (used.has(id)) id = base + "-" + n++;
      used.add(id);
      h.id = id;
    });
  }
  function wireArticleAnchors(article) {
    article.addEventListener("click", e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href === "#") return;
      let id;
      try { id = decodeURIComponent(href.slice(1)); } catch { id = href.slice(1); }
      const target = id ? article.querySelector('[id="'+CSS.escape(id)+'"]') : null;
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({behavior:"smooth", block:"start"});
      history.replaceState(null,"","#"+id);
    });
  }
  function buildToc(article) {
    const heads = [...article.querySelectorAll("h2")];
    if (heads.length < 2) return;
    const tocCard = $("#tocCard");
    if (!tocCard) return;
    tocCard.hidden = false;
    $("#tocList").innerHTML = heads.map(h => '<a href="#'+esc(h.id)+'" class="toc-link" data-target="'+esc(h.id)+'">'+esc(h.textContent)+'</a>').join("");
    tocObserver = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        $("#tocList").querySelectorAll(".toc-link").forEach(l => {
          const on = l.dataset.target === en.target.id;
          l.classList.toggle("active", on);
          if (on) l.setAttribute("aria-current","true"); else l.removeAttribute("aria-current");
        });
      });
    }, {rootMargin: "-80px 0px -68% 0px"});
    heads.forEach(h => tocObserver.observe(h));
  }
  function rewriteArticleLinks(article,path) {
    const base=rawUrl(path);
    article.querySelectorAll("a[href]").forEach(a=>{
      const href=a.getAttribute("href")||"";
      if (!href || href.startsWith("#") || href.startsWith("mailto:")) return;
      try {
        let resolved;
        if (href.startsWith("/")) resolved=new URL("https://raw.githubusercontent.com/"+course.owner+"/"+course.repo+"/main"+href);
        else resolved=new URL(href,base);
        if (resolved.hostname==="raw.githubusercontent.com" && resolved.pathname.includes("/main/")) {
          const marker="/"+course.owner+"/"+course.repo+"/main/";
          const at=resolved.pathname.indexOf(marker);
          const p=at>=0?decodeURI(resolved.pathname.slice(at+marker.length)):"";
          if (p.endsWith(".md") || p.endsWith(".markdown")) a.href="./?lesson="+encodeURIComponent(p);
          else a.href="https://github.com/"+course.owner+"/"+course.repo+"/blob/main/"+p;
        } else if (resolved.hostname==="github.com" && resolved.pathname.startsWith("/"+course.owner+"/"+course.repo+"/")) {
          a.href=resolved.href;
        } else {
          a.href=resolved.href;
          a.target="_blank"; a.rel="noopener noreferrer";
        }
      } catch {}
    });
    article.querySelectorAll("img[src]").forEach(img=>{
      try { img.src=new URL(img.getAttribute("src"),base).href; img.loading="lazy"; }
      catch {}
    });
    article.querySelectorAll("pre").forEach(pre=>{
      const btn=document.createElement("button");
      btn.type="button"; btn.className="copy-code"; btn.textContent="Copy";
      btn.setAttribute("aria-label","Copy code to clipboard");
      btn.addEventListener("click",async()=>{
        const code=pre.querySelector("code")?.innerText||pre.innerText;
        try { await navigator.clipboard.writeText(code); btn.textContent="Copied"; setTimeout(()=>btn.textContent="Copy",1300); }
        catch { btn.textContent="Select code"; }
      });
      pre.appendChild(btn);
    });
  }

  /* ---------- interactive lesson tools ---------- */
  const CHECKLIST_ITEMS = [
    "Read the full lesson and note the key ideas",
    "Complete the practical exercise or build steps",
    "Record the evidence or artefacts produced",
    "Validate your result against the lesson outcomes",
    "I can explain the main ideas to a colleague"
  ];
  function checklistFor(path) {
    const arr = checklists[path];
    return Array.isArray(arr) ? arr : CHECKLIST_ITEMS.map(()=>false);
  }
  function saveChecklist(path, arr) {
    checklists[path] = arr;
    try { localStorage.setItem(checkKey(), JSON.stringify(checklists)); } catch {}
  }
  function checklistCard(unit) {
    const state = checklistFor(unit.path);
    const items = CHECKLIST_ITEMS.map((label,i) =>
      '<li><label class="check-item"><input type="checkbox" data-check="'+i+'"'+(state[i]?' checked':'')+'><span>'+esc(label)+'</span></label></li>'
    ).join("");
    const doneCount = state.filter(Boolean).length;
    return '<div class="aside-card checklist-card"><h3>Lesson checklist</h3><ol class="check-list" data-lesson="'+esc(unit.path)+'">'+items+'</ol><p class="check-hint" aria-live="polite">'+doneCount+' of '+CHECKLIST_ITEMS.length+' steps done &middot; saved automatically</p></div>';
  }
  function notesCard(unit) {
    const text = typeof notes[unit.path] === "string" ? notes[unit.path] : "";
    return '<div class="aside-card notes-card"><h3>My notes</h3><label class="sr-only" for="lessonNotes">Notes for '+esc(unit.title)+'</label><textarea id="lessonNotes" rows="6" placeholder="Capture key ideas, decisions and evidence links. Saved automatically in this browser.">'+esc(text)+'</textarea><p class="check-hint" id="notesHint">'+(text?"Saved \u2713":"Notes are private to this browser")+'</p></div>';
  }
  function wireLessonTools(unit) {
    const list = $('.check-list');
    if (list) {
      list.addEventListener("change", e => {
        const box = e.target.closest('input[data-check]');
        if (!box) return;
        const idx = Number(box.dataset.check);
        const path = list.dataset.lesson;
        const arr = checklistFor(path);
        arr[idx] = box.checked;
        saveChecklist(path, arr);
        const doneCount = arr.filter(Boolean).length;
        const hint = list.parentElement.querySelector(".check-hint");
        if (hint) hint.textContent = doneCount + " of " + CHECKLIST_ITEMS.length + " steps done \u00B7 saved automatically";
      });
    }
    const ta = $("#lessonNotes");
    if (ta) {
      ta.addEventListener("input", () => {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
          const val = ta.value.slice(0, 20000);
          if (val) notes[unit.path] = val; else delete notes[unit.path];
          try { localStorage.setItem(notesKey(), JSON.stringify(notes)); } catch {}
          const hint = $("#notesHint");
          if (hint) hint.textContent = "Saved \u2713";
        }, 500);
      });
    }
    const toc = $("#tocList");
    if (toc) {
      toc.addEventListener("click", e => {
        const link = e.target.closest(".toc-link");
        if (!link) return;
        e.preventDefault();
        const target = $("#lessonArticle").querySelector('[id="'+CSS.escape(link.dataset.target)+'"]');
        if (target) { target.scrollIntoView({behavior:"smooth", block:"start"}); history.replaceState(null,"","#"+link.dataset.target); }
      });
    }
  }

  /* ---------- lesson shell ---------- */
  function renderLessonShell(unit,index) {
    const isResource = unit.kind === "Reference";
    const done = !isResource && completed.has(unit.path);
    const prev = index > 0 ? units[index-1] : null;
    const next = index >= 0 ? units[index+1] : null;
    header(unit.title);
    renderNav();
    const completionControl = isResource ? "" : '<button id="completeButton" class="tool-button '+(done?'completed':'')+'" aria-pressed="'+done+'">'+(done?'&#10003; Completed':'Mark complete')+'</button>';
    page.innerHTML = '<div class="lesson-head"><div><span class="lesson-tag">'+esc(unit.stage.title)+' &middot; '+esc(unit.kind||"Lesson")+'</span><h1>'+esc(unit.title)+'</h1><p>'+esc(unit.summary||"Read the lesson, work through the practical steps and record the evidence you produce.")+' <span class="read-time" id="readTime"></span></p></div><div class="lesson-tools">'+completionControl+'<a class="tool-button" href="'+esc(githubUrl(unit.path))+'" target="_blank" rel="noopener">Source &#8599;</a></div></div><div class="lesson-layout"><article id="lessonArticle" class="lesson-article"><div class="loading-state"><span class="loader"></span><p>Loading lesson content...</p></div></article><aside class="lesson-aside"><div class="aside-card toc-card" id="tocCard" hidden><h3>On this page</h3><nav id="tocList" class="toc-list" aria-label="Lesson sections"></nav></div>'+checklistCard(unit)+notesCard(unit)+'<div class="aside-card"><h3>In this course</h3><p>'+esc(unit.stage.summary||"Work through this stage before moving to the next.")+'</p></div><div class="aside-card"><h3>Useful links</h3><a href="'+esc(githubUrl(unit.path))+'" target="_blank" rel="noopener">Open source file &#8599;</a><a href="'+esc(course.repoUrl)+'/issues" target="_blank" rel="noopener">Ask a question &#8599;</a></div></aside></div><div class="lesson-bottom">'+(prev?'<button class="nav-button" data-path="'+esc(prev.path)+'"><small>&larr; PREVIOUS LESSON</small><strong>'+esc(prev.title)+'</strong></button>':'<span></span>')+(next?'<button class="nav-button next" data-path="'+esc(next.path)+'"><small>NEXT LESSON &rarr;</small><strong>'+esc(next.title)+'</strong></button>':'')+'</div>';
    const completeButton=$("#completeButton");
    if (completeButton) completeButton.addEventListener("click",()=>{
      const wasDone = completed.has(unit.path);
      if(wasDone) completed.delete(unit.path); else completed.add(unit.path);
      saveProgress(); saveLast(unit.path);
      completeButton.classList.toggle("completed", !wasDone);
      completeButton.innerHTML = wasDone ? "Mark complete" : "&#10003; Completed";
      completeButton.setAttribute("aria-pressed", String(!wasDone));
      renderNav();
    });
    wireLessonTools(unit);
    saveLast(unit.path);
  }
  async function openLesson(path,update=true) {
    const index=units.findIndex(u=>u.path===path);
    const resource=index<0?(course.resources||[]).find(r=>r.path===path):null;
    const isMarkdown=/\.(md|markdown)$/i.test(path||"");
    if(index<0&&!resource&&!isMarkdown){renderHome();return;}
    const stage={title:"Course reference",summary:"Use this document as supporting guidance for the course."};
    const unit=index>=0?units[index]:(resource?{...resource,kind:"Reference",stage}:{path,title:titleFromPath(path),kind:"Reference",stage});
    currentPath=path;
    isLessonView = true;
    destroyToc();
    if(update) setUrl(path);
    openSidebar(false);
    renderLessonShell(unit,index);
    const article=$("#lessonArticle");
    try {
      const response=await fetch(rawUrl(path),{cache:"no-cache"});
      if(!response.ok) throw new Error("HTTP "+response.status);
      const markdown=await response.text();
      const html=window.marked?marked.parse(markdown,{gfm:true,breaks:false}):"<pre>"+esc(markdown)+"</pre>";
      article.innerHTML=window.DOMPurify?DOMPurify.sanitize(html):html;
      assignHeadingIds(article);
      wireArticleAnchors(article);
      rewriteArticleLinks(article,path);
      buildToc(article);
      const words=(article.innerText||"").trim().split(/\s+/).filter(Boolean).length;
      const readTime=$("#readTime");
      if (readTime && words > 40) readTime.textContent = "\u00B7 about " + Math.max(1, Math.round(words/200)) + " min read";
      const source=document.createElement("div");
      source.className="source-row";
      source.innerHTML='<span>Original course material &middot; '+esc(path)+'</span><a href="'+esc(githubUrl(path))+'" target="_blank" rel="noopener">View on GitHub &#8599;</a>';
      article.appendChild(source);
    } catch(error) {
      isLessonView = false;
      article.innerHTML='<div class="empty-state"><h3>Lesson could not be loaded</h3><p>The portal could not retrieve this source file. Check your connection or open the original lesson directly.</p><a class="text-link" href="'+esc(githubUrl(path))+'" target="_blank" rel="noopener">Open lesson on GitHub &#8599;</a><p class="completion-message">'+esc(error.message)+'</p></div>';
    }
    window.scrollTo({top:0,behavior:"auto"});
    focusMain();
  }
  function onNavigate(path) {
    if(!path){renderHome();setUrl("");return;}
    if(units.some(u=>u.path===path)){openLesson(path);return;}
    const resource=(course.resources||[]).find(r=>r.path===path);
    if(resource){openLesson(path);return;}
    if(/\.(md|markdown)$/i.test(path)){openLesson(path);return;}
    window.open(githubUrl(path),"_blank","noopener");
  }

  /* ---------- learning record modal ---------- */
  let recordEl = null;
  let lastFocus = null;
  function ensureRecordModal() {
    if (recordEl) return recordEl;
    recordEl = document.createElement("div");
    recordEl.className = "record-overlay";
    recordEl.hidden = true;
    recordEl.innerHTML =
      '<div class="record-dialog" role="dialog" aria-modal="true" aria-labelledby="recordTitle">'+
      '<div class="record-head"><h2 id="recordTitle">My learning record</h2><button type="button" class="record-close" aria-label="Close learning record">&times;</button></div>'+
      '<div class="record-body">'+
      '<div class="record-progress"><div class="mini-progress-head"><span>Course progress</span><strong id="recordPct">0%</strong></div><div class="progress-track"><span id="recordBar"></span></div><small id="recordText"></small></div>'+
      '<label class="record-field"><span>Your name (used on certificates and reports)</span><input id="learnerNameInput" type="text" maxlength="80" placeholder="e.g. Amina Wanjiru"></label>'+
      '<div class="record-actions">'+
      '<button type="button" class="button primary record-cta" id="certBtn">Download certificate</button>'+
      '<button type="button" class="record-btn" id="backupBtn">Download progress backup</button>'+
      '<button type="button" class="record-btn" id="importBtn">Import progress backup</button>'+
      '<button type="button" class="record-btn" id="notesBtn">Download all notes</button>'+
      '<button type="button" class="record-btn" id="printBtn">Print learning report</button>'+
      '<button type="button" class="record-btn danger" id="resetBtn">Reset progress</button>'+
      '</div>'+
      '<input type="file" id="importFile" accept="application/json,.json" hidden>'+
      '<p class="record-note">Everything here is stored only in this browser. Download a backup to move your record to another device.</p>'+
      '</div></div>';
    document.body.appendChild(recordEl);
    const printHolder = document.createElement("div");
    printHolder.id = "printReport";
    printHolder.setAttribute("aria-hidden", "true");
    document.body.appendChild(printHolder);
    recordEl.querySelector(".record-close").addEventListener("click", closeRecord);
    recordEl.addEventListener("click", e => { if (e.target === recordEl) closeRecord(); });
    $("#learnerNameInput").addEventListener("input", e => setLearnerName(e.target.value));
    $("#certBtn").addEventListener("click", downloadCertificate);
    $("#backupBtn").addEventListener("click", exportProgress);
    $("#importBtn").addEventListener("click", () => $("#importFile").click());
    $("#importFile").addEventListener("change", e => {
      const file = e.target.files && e.target.files[0];
      if (file) importProgress(file);
      e.target.value = "";
    });
    $("#notesBtn").addEventListener("click", exportNotes);
    $("#printBtn").addEventListener("click", printReport);
    $("#resetBtn").addEventListener("click", () => {
      if (confirm("Reset all lesson completion marks for this course? Your notes and checklist are kept.")) {
        completed = new Set();
        saveProgress();
        refreshRecord();
        if (currentPath && units.some(u=>u.path===currentPath)) { const i = units.findIndex(u=>u.path===currentPath); renderLessonShell(units[i], i); }
        else renderHome();
      }
    });
    return recordEl;
  }
  function refreshRecord() {
    if (!recordEl || recordEl.hidden) return;
    const total = units.length || 1;
    const done = units.filter(u => completed.has(u.path)).length;
    const pct = Math.round(done / total * 100);
    $("#recordPct").textContent = pct + "%";
    $("#recordBar").style.width = pct + "%";
    $("#recordText").textContent = done + " of " + total + " lessons completed";
    const nameInput = $("#learnerNameInput");
    if (nameInput && document.activeElement !== nameInput) nameInput.value = learnerName();
    const cert = $("#certBtn");
    if (cert) {
      const ready = units.length > 0 && done === units.length;
      cert.disabled = !ready;
      cert.title = ready ? "Download your completion certificate" : "Available when every lesson is marked complete";
    }
  }
  function openRecord() {
    ensureRecordModal();
    lastFocus = document.activeElement;
    recordEl.hidden = false;
    refreshRecord();
    const first = $("#learnerNameInput");
    if (first) first.focus();
  }
  function closeRecord() {
    if (recordEl) recordEl.hidden = true;
    if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus();
  }
  function download(name, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function safeName(s) { return String(s||"course").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,60) || "course"; }
  function exportProgress() {
    const payload = { version: 1, repo: course.repo, title: course.title, completed: [...completed], lastOpened: lastOpenedPath, exportedAt: new Date().toISOString() };
    download(safeName(course.title)+"-progress-backup.json", new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));
  }
  function importProgress(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result));
        const list = Array.isArray(data) ? data : data.completed;
        if (!Array.isArray(list)) throw new Error("No completed lesson list found in this file");
        completed = new Set(list.filter(p => typeof p === "string" && units.some(u => u.path === p)));
        saveProgress();
        refreshRecord();
        if (currentPath && units.some(u=>u.path===currentPath)) { const i = units.findIndex(u=>u.path===currentPath); renderLessonShell(units[i], i); }
        else renderHome();
        alert("Progress imported: " + completed.size + " lessons marked complete.");
      } catch (err) {
        alert("Could not import this backup: " + err.message);
      }
    };
    reader.readAsText(file);
  }
  function exportNotes() {
    const lines = ["# "+(course.title||"Course")+" - learning notes", "", "Exported: " + new Date().toLocaleString()];
    if (learnerName()) lines.push("Learner: " + learnerName());
    lines.push("");
    let count = 0;
    units.forEach(u => {
      const text = notes[u.path];
      if (text) {
        count++;
        lines.push("## " + (u.number ? u.number + ". " : "") + u.title, "", text.trim(), "");
      }
    });
    Object.keys(notes).forEach(p => {
      if (!units.some(u=>u.path===p) && notes[p]) {
        count++;
        lines.push("## " + p, "", notes[p].trim(), "");
      }
    });
    if (!count) lines.push("_No notes recorded yet._");
    download(safeName(course.title)+"-notes.md", new Blob([lines.join("\n")],{type:"text/markdown"}));
  }
  function printReport() {
    const holder = $("#printReport");
    if (!holder) return;
    const name = learnerName() || "Course learner";
    const done = units.filter(u=>completed.has(u.path));
    const rows = (course.stages||[]).map(st =>
      '<tr><th colspan="2">'+esc(st.title)+'</th></tr>' +
      (st.modules||[]).map(u =>
        '<tr><td>'+esc(u.title)+'</td><td>'+(completed.has(u.path)?"Completed":"Not yet completed")+'</td></tr>'
      ).join("")
    ).join("");
    holder.innerHTML =
      '<h1>'+esc(course.title||"Course")+' - learning report</h1>'+
      '<p class="print-meta">Learner: '+esc(name)+' &middot; Printed: '+new Date().toLocaleDateString()+' &middot; Progress: '+done.length+' of '+units.length+' lessons ('+(units.length?Math.round(done.length/units.length*100):0)+'%)</p>'+
      '<p class="print-meta">Self-reported record kept in the learner browser. Course materials: '+esc(course.repoUrl||"")+'</p>'+
      '<table class="print-table">'+rows+'</table>'+
      '<h2>Notes summary</h2>'+
      (Object.keys(notes).length ? Object.keys(notes).map(p=>'<h3>'+esc(p)+'</h3><p class="print-notes">'+esc(String(notes[p]).slice(0,600))+'</p>').join("") : '<p>No notes recorded yet.</p>');
    window.print();
  }
  function downloadCertificate() {
    if (!units.length || units.filter(u=>completed.has(u.path)).length !== units.length) return;
    const name = learnerName() || "Course learner";
    const W = 1600, H = 1000;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    const grad = ctx.createLinearGradient(0,0,W,H);
    grad.addColorStop(0,"#13233a"); grad.addColorStop(0.65,"#1a3850"); grad.addColorStop(1,"#116a66");
    ctx.fillStyle = grad; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle = "#27c4a0"; ctx.lineWidth = 6; ctx.strokeRect(28,28,W-56,H-56);
    ctx.strokeStyle = "#ffffff33"; ctx.lineWidth = 2; ctx.strokeRect(44,44,W-88,H-88);
    ctx.textAlign = "center";
    ctx.fillStyle = "#77e0c8";
    ctx.font = "700 26px Manrope, sans-serif";
    ctx.fillText("C E R T I F I C A T E   O F   C O M P L E T I O N", W/2, 170);
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 64px Manrope, sans-serif";
    ctx.fillText(name, W/2, 300);
    ctx.font = "400 30px DM Sans, sans-serif";
    ctx.fillStyle = "#c8d5e4";
    ctx.fillText("has completed all " + units.length + " units of", W/2, 380);
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 52px Manrope, sans-serif";
    const title = course.title || "this course";
    ctx.fillText(title.length > 46 ? title.slice(0,45) + "\u2026" : title, W/2, 460);
    ctx.font = "400 26px DM Sans, sans-serif";
    ctx.fillStyle = "#c8d5e4";
    ctx.fillText("Self-paced project-led study with practical evidence in every unit", W/2, 540);
    ctx.fillStyle = "#8fa1b9";
    ctx.font = "400 22px DM Sans, sans-serif";
    ctx.fillText("Completed on " + new Date().toLocaleDateString(undefined,{year:"numeric",month:"long",day:"numeric"}), W/2, 640);
    ctx.font = "400 19px DM Sans, sans-serif";
    ctx.fillStyle = "#8fa1b9";
    ctx.fillText("Self-reported completion record kept in the learner's browser", W/2, 700);
    ctx.fillStyle = "#8fa1b9";
    ctx.fillText("Course materials: " + (course.repoUrl || "").replace("https://",""), W/2, 740);
    c.toBlob(blob => {
      if (blob) download(safeName(course.title)+"-completion-certificate.png", blob);
    }, "image/png");
  }

  /* ---------- reading progress ---------- */
  function updateReadBar() {
    const bar = $("#readProgressBar");
    if (!bar) return;
    if (!isLessonView) { bar.style.width = "0%"; return; }
    const article = $("#lessonArticle");
    if (!article) return;
    const rect = article.getBoundingClientRect();
    const aTop = rect.top + window.scrollY;
    const span = Math.max(article.offsetHeight - window.innerHeight * 0.4, 1);
    const p = Math.min(1, Math.max(0, (window.scrollY - aTop + window.innerHeight * 0.4) / span));
    bar.style.width = (p * 100).toFixed(1) + "%";
  }
  window.addEventListener("scroll", updateReadBar, {passive:true});

  /* ---------- global events ---------- */
  document.addEventListener("click",e=>{
    const target=e.target.closest("[data-path]");
    if(target){e.preventDefault();onNavigate(target.dataset.path);return;}
    const action=e.target.closest("[data-action]");
    if(action?.dataset.action==="home"){renderHome();setUrl("");openSidebar(false);}
  });
  $("#menuToggle").addEventListener("click",()=>openSidebar(!$("#sidebar").classList.contains("open")));
  $("#sidebarScrim").addEventListener("click",()=>openSidebar(false));
  $("#themeToggle").addEventListener("click", toggleTheme);
  $("#recordOpen").addEventListener("click", openRecord);
  $("#recordOpenTop").addEventListener("click", openRecord);
  const search=$("#courseSearch");
  search.addEventListener("input",()=>{const q=search.value;if(q.trim().length>=2)renderSearch(q);else if(!q.trim()&&currentPath==="")renderHome();});
  search.addEventListener("keydown",e=>{if(e.key==="Escape"){search.value="";renderHome();}});
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"){
      if(recordEl && !recordEl.hidden){closeRecord();return;}
      openSidebar(false);
    }
    if(e.key==="/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();search.focus();}
  });
  window.addEventListener("popstate",()=>{const p=new URLSearchParams(location.search).get("lesson");if(p)openLesson(p,false);else renderHome();});

  /* ---------- init ---------- */
  initTheme();
  async function init(){
    try{
      const response=await fetch("course.json",{cache:"no-cache"});
      if(!response.ok)throw new Error("Course manifest unavailable");
      course=await response.json();
      course.owner=course.owner||"collins-muchiri";
      units=flatten(course.stages);
      readProgress();
      readNotes();
      readChecklists();
      readLast();
      try {
        const searchResponse=await fetch("search-index.json",{cache:"no-cache"});
        if(searchResponse.ok){
          const entries=await searchResponse.json();
          lessonSearch=new Map(entries.map(entry=>[entry.path,entry.content||""]));
          searchIndexLoaded=true;
        }
      } catch {}
      const mark=(course.brandMark||String(course.shortTitle||course.title||"C").trim()[0]||"C").toUpperCase();
      $("#brandMark").textContent=mark;
      $("#brandName").textContent=course.brandName||course.shortTitle||course.title;
      $("#brandCourse").textContent=course.shortTitle||course.title;
      $("#repoLink").href=course.repoUrl;
      $("#topRepoLink").href=course.repoUrl;
      $("#footerCourse").textContent=course.title+" \u00B7 "+(course.license||"Open learning");
      document.title=course.title;
      renderNav();
      const path=new URLSearchParams(location.search).get("lesson");
      if(path)openLesson(path,false);else renderHome();
    }catch(error){
      page.innerHTML='<div class="empty-state"><h2>Course portal setup needed</h2><p>'+esc(error.message)+'. Make sure course.json is deployed alongside index.html.</p></div>';
    }
  }
  init();
})();
