import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity, BookOpen, Bookmark, Brain, CheckCircle2, ChevronRight, CircleHelp,
  Crown, GraduationCap, Home, Library, Menu, Search, Sparkles, Stethoscope,
  Target, Trophy, Users, X, Zap, Languages, ClipboardList, ArrowLeft, RotateCcw
} from "lucide-react";
import "./style.css";

const courses = [
  { id:"foundation", name:"FOUNDATION", sub:"Восстанови фундамент", color:"mint", desc:"Системно повторяем базу ортопедической стоматологии.", modules:[
    {id:"f1", title:"Введение в ортопедическую стоматологию", time:"25 мин", lessons:[
      ["Что изучает ортопедическая стоматология","Ортопедическая стоматология изучает диагностику, профилактику и лечение нарушений целостности зубов, зубных рядов и функций зубочелюстной системы с помощью несъёмных и съёмных конструкций. Врач оценивает не только дефект, но и его влияние на жевание, речь, эстетику и состояние тканей."],
      ["Цели ортопедического лечения","Основные цели: восстановить функцию жевания и речи, обеспечить эстетику, сохранить оставшиеся ткани зубов и пародонт, предупредить дальнейшие деформации и добиться долговременной стабильности конструкции."],
      ["Основные виды протезирования","По способу фиксации конструкции делят на несъёмные (коронки, вкладки, виниры, мостовидные протезы), съёмные (частичные и полные протезы) и условно-съёмные конструкции, например некоторые варианты протезирования на имплантатах."]
    ]},
    {id:"f2", title:"Анатомия зубов и зубных рядов", time:"35 мин", lessons:[
      ["Анатомическая форма зуба","Коронка зуба имеет характерные бугры, фиссуры, контактные поверхности и экватор. Их форма связана с функцией: режущие края и бугры участвуют в откусывании и измельчении пищи, а контактные пункты помогают сохранять положение зубов в ряду."],
      ["Зубные дуги","Зубные дуги имеют индивидуальную форму и обеспечивают распределение жевательной нагрузки. При планировании конструкции учитывают положение зубов, ширину дуги, межальвеолярные взаимоотношения и окклюзионную плоскость."],
      ["Пародонт и опорные ткани","Пародонт включает десну, цемент корня, периодонтальную связку и альвеолярную кость. Состояние опорных тканей определяет прогноз зуба и допустимость его использования в качестве опоры протеза."]
    ]},
    {id:"f3", title:"Дефекты зубов и зубных рядов", time:"30 мин", lessons:[
      ["Дефекты коронковой части зуба","Дефекты могут быть кариозного и некариозного происхождения, травматическими или связанными с износом. При выборе восстановления оценивают объём сохранившихся тканей, расположение дефекта, нагрузку и возможность надёжной адгезии."],
      ["Дефекты зубных рядов","Отсутствие одного или нескольких зубов меняет распределение нагрузки и может сопровождаться наклоном соседних зубов, выдвижением антагонистов и нарушением окклюзионных контактов."],
      ["Классификация по Кеннеди","Классификация Кеннеди описывает частичные дефекты зубных рядов: I класс — двусторонние концевые дефекты; II — односторонний концевой; III — включённый дефект; IV — передний дефект, пересекающий среднюю линию."]
    ]},
    {id:"f4", title:"Обследование ортопедического пациента", time:"40 мин", lessons:[
      ["Сбор анамнеза","Уточняют жалобы, историю заболевания, перенесённое лечение, общесоматические заболевания, лекарства, аллергии, привычки и ожидания пациента. Важно выяснить, что именно пациент считает главным результатом лечения."],
      ["Клиническое обследование","Оценивают лицо и улыбку, слизистую оболочку, зубы, пародонт, подвижность, окклюзию, межальвеолярное пространство и состояние существующих конструкций. Результаты фиксируют в медицинской документации."],
      ["Дополнительные методы","По показаниям используют рентгенологические исследования, диагностические модели или цифровые сканы, фотографии, анализ окклюзии и консультации смежных специалистов."]
    ]},
    {id:"f5", title:"Окклюзия и артикуляция", time:"35 мин", lessons:[
      ["Понятие окклюзии","Окклюзия — взаимоотношение зубных рядов при смыкании. При анализе оценивают статические контакты, распределение нагрузки, стабильность положения нижней челюсти и наличие преждевременных контактов."],
      ["Артикуляция","Артикуляция — динамические взаимоотношения зубных рядов при движениях нижней челюсти. Важны протрузия, латеротрузия и движения, связанные с жеванием."],
      ["Окклюзионные контакты","Контакты должны обеспечивать функциональную стабильность и не создавать перегрузку отдельных зубов или конструкций. Их анализ проводят в клиническом контексте, а не по одному изолированному признаку."]
    ]},
    {id:"f6", title:"Препарирование и оттиски", time:"40 мин", lessons:[
      ["Принципы препарирования","Препарирование должно обеспечивать место для материала, путь введения и ретенцию конструкции, сохраняя максимум здоровых тканей. Геометрия зависит от типа реставрации и выбранного материала."],
      ["Финишная линия","Форма и положение финишной линии определяются клинической ситуацией, материалом и состоянием тканей. Край должен быть чётким, непрерывным и доступным для точного отображения."],
      ["Оттиски и цифровые сканы","Традиционный оттиск должен точно передавать границы препарирования и окружающие ткани. Цифровое сканирование позволяет получить виртуальную модель, но качество зависит от изоляции, видимости края и техники сканирования."]
    ]},
    {id:"f7", title:"Основные ортопедические конструкции", time:"35 мин", lessons:[
      ["Вкладки и накладки","Вкладки и накладки применяют для восстановления дефектов коронковой части. Выбор зависит от объёма разрушения, расположения стенок, окклюзионной нагрузки и возможности адгезивной фиксации."],
      ["Коронки","Коронка восстанавливает форму и функцию зуба при значительном разрушении. При планировании учитывают феррул-эффект, состояние культи, пародонт, окклюзию и свойства материала."],
      ["Мостовидные и съёмные протезы","Мостовидный протез замещает дефект за счёт опоры на зубы или имплантаты. Съёмные конструкции пациент может самостоятельно извлекать для гигиены; их проектирование требует оценки опоры, фиксации и стабилизации."]
    ]}
  ]},
  { id:"advanced", name:"ADVANCED", sub:"Углублённая клиника", color:"gold", desc:"Современные материалы, цифровые протоколы и комплексное планирование.", modules:[
    {id:"a1", title:"Комплексная реабилитация", time:"50 мин", lessons:[
      ["Диагностический этап","Комплексная реабилитация начинается с формулирования проблем и целей лечения. Необходимо оценить эстетику, функцию, пародонт, эндодонтический статус, объём тканей и риски."],
      ["Планирование последовательности","План может включать санацию, пародонтологическую и эндодонтическую подготовку, ортодонтический этап, хирургическую подготовку и ортопедическое восстановление. Последовательность индивидуальна."],
      ["Временные конструкции","Временные реставрации помогают проверить эстетику, фонетику, окклюзию и переносимость будущего дизайна. Они также защищают подготовленные зубы на период изготовления постоянных конструкций."]
    ]},
    {id:"a2", title:"Керамика и диоксид циркония", time:"45 мин", lessons:[
      ["Стеклокерамика","Стеклокерамические материалы обладают эстетическими свойствами и могут применяться в адгезивных реставрациях. Протокол обработки зависит от конкретного состава материала."],
      ["Диоксид циркония","Диоксид циркония — поликристаллическая керамика с высокой прочностью. Различные поколения материалов отличаются оптическими и механическими характеристиками; выбор зависит от клинической задачи."],
      ["Цементирование керамики","Протокол фиксации нельзя универсализировать: он зависит от материала, конструкции и рекомендаций производителя. Для циркония применяют специальные методы подготовки поверхности и цементы, совместимые с выбранным протоколом."]
    ]},
    {id:"a3", title:"Виниры, inlay, onlay и overlay", time:"40 мин", lessons:[
      ["Показания к винирам","Виниры могут применяться для коррекции формы, цвета и отдельных дефектов фронтальных зубов. До лечения оценивают окклюзию, объём эмали, парафункции и ожидания пациента."],
      ["Вкладки и накладки","Inlay располагается внутри бугров, onlay покрывает один или несколько бугров, overlay может покрывать всю окклюзионную поверхность. Терминология в литературе может различаться."],
      ["Адгезивный подход","Успех адгезивной реставрации зависит от изоляции, подготовки субстрата, совместимости материалов и соблюдения инструкций производителя."]
    ]},
    {id:"a4", title:"Цифровая стоматология CAD/CAM", time:"45 мин", lessons:[
      ["Цифровой рабочий процесс","Цифровой процесс включает получение данных, проектирование реставрации, изготовление и клиническую примерку. На каждом этапе возможны ошибки, влияющие на посадку и контакты."],
      ["Внутриротовое сканирование","Для качественного скана важны сухое поле, последовательная траектория и видимость границ. Сложные поддесневые края и подвижные ткани могут снижать точность."],
      ["CAD/CAM изготовление","Реставрации могут фрезероваться из промышленных блоков или дисков. После изготовления выполняют предусмотренные материалом этапы обработки, спекания, глазурования или полировки."]
    ]},
    {id:"a5", title:"Имплантационное протезирование", time:"50 мин", lessons:[
      ["Планирование ортопедической части","Ортопедическое планирование имплантации включает позицию будущей коронки, профиль прорезывания, доступ для гигиены, окклюзионную нагрузку и тип фиксации."],
      ["Винтовая и цементная фиксация","Винтовая фиксация облегчает снятие конструкции, но требует планирования шахты винта. Цементная фиксация может быть эстетически удобной, однако важно контролировать остатки цемента."],
      ["Профиль прорезывания","Контур мягких тканей и форма коронки должны обеспечивать эстетику и возможность гигиены. Избыточно выпуклый профиль может затруднять очищение."]
    ]},
    {id:"a6", title:"Осложнения и междисциплинарное планирование", time:"45 мин", lessons:[
      ["Биологические осложнения","К ним могут относиться вторичный кариес, воспаление тканей пародонта, эндодонтические проблемы и перегрузка опор. Профилактика начинается с диагностики и контроля факторов риска."],
      ["Технические осложнения","Возможны сколы, расцементировка, переломы, износ и ослабление винтовых соединений. Тактика зависит от причины, материала и возможности ремонта."],
      ["Командный подход","Сложные случаи требуют согласования действий ортопеда, терапевта, хирурга, пародонтолога и ортодонта. План должен быть понятен пациенту и учитывать поддерживающую терапию."]
    ]}
  ]}
];

const glossary = [
 ["Crown","Коронка","Несъёмная конструкция, покрывающая коронковую часть зуба."],
 ["Veneer","Винир","Тонкая реставрация, чаще покрывающая вестибулярную поверхность."],
 ["Abutment","Абатмент / опора","Элемент, соединяющий имплантат с ортопедической конструкцией."],
 ["Occlusion","Окклюзия","Взаимоотношение зубных рядов при смыкании."],
 ["Articulation","Артикуляция","Динамические взаимоотношения зубных рядов при движениях нижней челюсти."],
 ["Impression","Оттиск","Негативное отображение тканей протезного ложа и зубов."],
 ["Intraoral scanner","Внутриротовой сканер","Устройство для получения цифрового отображения полости рта."],
 ["Zirconia","Диоксид циркония","Поликристаллический керамический материал."],
 ["Pontic","Промежуточная часть","Искусственный зуб в составе мостовидного протеза."],
 ["Margin","Край / граница препарирования","Переход между препарированной и непрепарированной поверхностью."]
];

const quiz = [
 {q:"Какой класс по Кеннеди соответствует двустороннему концевому дефекту зубного ряда?",a:["I класс","II класс","III класс","IV класс"],correct:0,why:"I класс — двусторонние концевые дефекты."},
 {q:"Что описывает термин «артикуляция»?",a:["Только центральную окклюзию","Динамические взаимоотношения зубных рядов","Степень подвижности зуба","Форму альвеолярного гребня"],correct:1,why:"Артикуляция описывает динамические контакты при движениях нижней челюсти."},
 {q:"Какой материал относится к поликристаллической керамике?",a:["Композит","Диоксид циркония","Альгинат","Гипс"],correct:1,why:"Диоксид циркония — поликристаллический керамический материал."},
 {q:"Что особенно важно для точного цифрового сканирования края препарирования?",a:["Сухое поле и хорошая видимость границы","Максимальная скорость сканирования","Отсутствие ретракции во всех случаях","Сканирование только антагонистов"],correct:0,why:"Влага и невидимые участки края снижают качество цифрового отображения."},
 {q:"Что означает термин «pontic»?",a:["Абатмент","Промежуточная часть мостовидного протеза","Финишная линия","Окклюзионный валик"],correct:1,why:"Pontic — искусственный зуб, замещающий дефект в мостовидном протезе."}
];

const initial = () => {
 try { return JSON.parse(localStorage.getItem("zy-progress") || '{"done":[],"saved":[],"quizBest":0}"); }
 catch { return {done:[],saved:[],quizBest:0}; }
};

function App(){
 const [page,setPage]=useState("home");
 const [progress,setProgress]=useState(initial);
 const [activeCourse,setActiveCourse]=useState("foundation");
 const [activeLesson,setActiveLesson]=useState(null);
 const [lessonIndex,setLessonIndex]=useState(0);
 const [search,setSearch]=useState("");
 const [quizIndex,setQuizIndex]=useState(0);
 const [answers,setAnswers]=useState({});
 const [quizFinished,setQuizFinished]=useState(false);
 const [showMenu,setShowMenu]=useState(false);
 const [toast,setToast]=useState("");
 const [caseOpen,setCaseOpen]=useState(false);
 useEffect(()=>{localStorage.setItem("zy-progress",JSON.stringify(progress));},[progress]);
 useEffect(()=>{const tg=window.Telegram?.WebApp;if(tg){tg.ready();tg.expand();}},[]);
 const notify=(s)=>{setToast(s);setTimeout(()=>setToast(""),2300)};
 const totalLessons=courses.reduce((n,c)=>n+c.modules.reduce((m,x)=>m+x.lessons.length,0),0);
 const allLessons=courses.flatMap(c=>c.modules.flatMap(m=>m.lessons.map((l,i)=>({id:`${m.id}-${i}`,title:l[0],body:l[1],module:m.title,course:c.name}))));
 const percent=Math.round(progress.done.length/totalLessons*100);
 const toggleDone=(id)=>setProgress(p=>({...p,done:p.done.includes(id)?p.done.filter(x=>x!==id):[...p.done,id]}));
 const openLesson=(module,idx,course)=>{setActiveLesson({module,idx,course});setLessonIndex(idx);setPage("lesson");};
 const nav=[["home","Главная",Home],["academy","Академия",GraduationCap],["cases","Клиника",Stethoscope],["english","English",Languages],["library","Библиотека",Library],["progress","Прогресс",Activity]];
 const filtered=allLessons.filter(x=>(x.title+" "+x.module+" "+x.body).toLowerCase().includes(search.toLowerCase()));
 const currentModule=activeLesson?.module;
 const currentLesson=currentModule?.lessons[lessonIndex];
 const currentId=currentModule?`${currentModule.id}-${lessonIndex}`:"";
 const isDone=progress.done.includes(currentId);
 const finishQuiz=()=>{const score=quiz.reduce((n,q,i)=>n+(answers[i]===q.correct?1:0),0);setProgress(p=>({...p,quizBest:Math.max(p.quizBest,score)}));setQuizFinished(true);};
 const resetQuiz=()=>{setAnswers({});setQuizIndex(0);setQuizFinished(false);};
 const courseDone=(c)=>c.modules.reduce((n,m)=>n+m.lessons.length,0);
 return <div className="app">
  <header className="topbar"><button className="brand" onClick={()=>setPage("home")}><span className="logo">Я</span><span><b>ЦИРКОНИЕВЫЕ ЯЩЕРЫ</b><small>СТОМАТОЛОГИЧЕСКАЯ АКАДЕМИЯ</small></span></button><div className="top-right"><span className="online"><i/>учебная сессия</span><button className="iconbtn mobile-menu" onClick={()=>setShowMenu(!showMenu)}><Menu size={20}/></button><div className="avatar">А</div></div></header>
  <div className="shell">
   <aside className={`sidebar ${showMenu?"show":""}`}><div className="side-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>{nav.map(([id,label,Icon])=><button key={id} className={`navitem ${page===id?"active":""}`} onClick={()=>{setPage(id);setShowMenu(false)}}><Icon size={18}/>{label}{id==="progress"&&<span className="nav-count">{percent}%</span>}</button>)}<div className="side-card"><div className="mascot">🦎</div><b>Ящер-наставник</b><p>Маленькими шагами — к большой клинике.</p><span className="tag">учимся вместе</span></div><div className="side-foot">v1.0 · ORTHOPEDIC DENTISTRY</div></aside>
   <main className="content">
    {page==="home"&&<><div className="hero"><div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> YOUR DENTAL KNOWLEDGE LAB</div><h1>Знания, которые<br/><em>держат форму.</em></h1><p>Твоя персональная академия ортопедической стоматологии. Повторяй, углубляйся, проверяй себя.</p><button className="primary" onClick={()=>setPage("academy")}>Продолжить обучение <ChevronRight size={17}/></button></div><div className="hero-art"><div className="orb orb1"/><div className="orb orb2"/><div className="tooth">◈</div><div className="mascot-big">🦎</div><div className="float-note">LAB / 001<br/><b>KNOWLEDGE</b></div></div></div>
     <div className="section-head"><div><div className="eyebrow">ТВОЯ ТРАЕКТОРИЯ</div><h2>Учебные уровни</h2></div><button className="textbtn" onClick={()=>setPage("academy")}>Все модули <ChevronRight size={16}/></button></div>
     <div className="course-grid">{courses.map(c=><button className={`course-card ${c.color}`} key={c.id} onClick={()=>{setActiveCourse(c.id);setPage("academy")}}><div className="course-top"><span className="course-code">{c.name}</span><span className="round-arrow"><ChevronRight size={17}/></span></div><h3>{c.sub}</h3><p>{c.desc}</p><div className="course-bottom"><span>{c.modules.length} модулей · {courseDone(c)} тем</span><div className="mini-bar"><i style={{width:`${Math.round(c.modules.reduce((n,m)=>n+m.lessons.filter((_,i)=>progress.done.includes(`${m.id}-${i}`)).length,0)/courseDone(c)*100)}%`}}/></div></div></button>)}</div>
     <div className="dashboard-grid"><div className="panel progress-panel"><div className="panel-title"><span><Activity size={17}/> ТВОЙ ПРОГРЕСС</span><b>{percent}%</b></div><div className="big-progress"><i style={{width:percent+"%"}}/></div><div className="progress-caption"><span>{progress.done.length} тем завершено</span><span>{totalLessons} всего</span></div><button className="textbtn" onClick={()=>setPage("progress")}>Открыть статистику <ChevronRight size={15}/></button></div><div className="panel quick-panel"><div className="panel-title"><span><Zap size={17}/> БЫСТРЫЙ СТАРТ</span></div><button onClick={()=>setPage("quiz")}><Brain size={19}/><span><b>Проверить знания</b><small>5 вопросов · мини-тест</small></span><ChevronRight size={16}/></button><button onClick={()=>setPage("english")}><Languages size={19}/><span><b>Повторить English</b><small>Термины ортопедии</small></span><ChevronRight size={16}/></button></div></div>
    </>}
    {page==="academy"&&<><div className="page-intro"><div className="eyebrow">CURRICULUM / 01</div><h1>Учебная <em>программа</em></h1><p>От системного повторения базы к клиническому мышлению.</p></div><div className="tabs"><button className={activeCourse==="foundation"?"selected":""} onClick={()=>setActiveCourse("foundation")}>FOUNDATION <small>БАЗА</small></button><button className={activeCourse==="advanced"?"selected":""} onClick={()=>setActiveCourse("advanced")}>ADVANCED <small>УГЛУБЛЕНИЕ</small></button></div>{courses.filter(c=>c.id===activeCourse).map(c=><div key={c.id} className="module-list">{c.modules.map((m,i)=><div className="module" key={m.id}><div className="module-no">{String(i+1).padStart(2,"0")}</div><div className="module-info"><h3>{m.title}</h3><p>{m.lessons.length} урока · {m.time}</p><div className="lesson-chips">{m.lessons.map((l,j)=><button key={j} onClick={()=>openLesson(m,j,c)} className={progress.done.includes(`${m.id}-${j}`)?"chip-done":""}><span>{progress.done.includes(`${m.id}-${j}`)?"✓":`${j+1}`}</span>{l[0]}</button>)}</div></div><ChevronRight className="module-chevron" size={18}/></div>)}</div>)}</>}
    {page==="lesson"&&currentLesson&&<><button className="back" onClick={()=>setPage("academy")}><ArrowLeft size={16}/> К программе</button><div className="lesson-wrap"><div className="eyebrow">{activeLesson.course.name} / {currentModule.title}</div><div className="lesson-count">УРОК {lessonIndex+1} ИЗ {currentModule.lessons.length}</div><h1>{currentLesson[0]}</h1><div className="lesson-body"><p>{currentLesson[1]}</p><div className="keypoint"><Sparkles size={18}/><span><b>Клиническая мысль</b><br/>Любое ортопедическое решение начинается с диагностики и оценки прогноза, а не с выбора материала или конструкции.</span></div><h3>Проверь себя</h3><p className="check-question">Сформулируй своими словами, какие факторы нужно оценить перед выбором ортопедической конструкции.</p></div><div className="lesson-actions"><button className={isDone?"done-btn":"primary"} onClick={()=>{toggleDone(currentId);notify(isDone?"Отметка снята":"Урок отмечен как изученный")}}>{isDone?<><CheckCircle2 size={17}/> Изучено</>:<>Отметить как изученное <CheckCircle2 size={17}/></>}</button><button className="secondary" onClick={()=>{if(lessonIndex<currentModule.lessons.length-1)setLessonIndex(lessonIndex+1);else {setPage("academy");notify("Модуль просмотрен")}}}>Следующий урок <ChevronRight size={16}/></button></div></div></>}
    {page==="cases"&&<><div className="page-intro"><div className="eyebrow">CLINICAL THINKING / 02</div><h1>Клиническая <em>комната</em></h1><p>Разбирай ситуацию, формулируй проблемы и строй план лечения.</p></div><div className="case-card"><div className="case-label">CASE FILE · 001</div><div className="case-top"><div><h2>Дефект бокового отдела</h2><p>Учебный сценарий · ортопедическая стоматология</p></div><span className="case-stamp">TRAINING</span></div><div className="case-data"><div><small>ПАЦИЕНТ</small><b>Условный клинический случай</b></div><div><small>ЗАПРОС</small><b>Восстановление жевательной функции</b></div><div><small>ЗАДАЧА</small><b>Составить диагностический план</b></div></div><p className="case-text">Пациент обратился с жалобой на затруднённое пережёвывание пищи из-за отсутствия нескольких боковых зубов. До выбора конструкции необходимо собрать анамнез, оценить оставшиеся зубы, состояние пародонта, окклюзию и объём тканей протезного ложа.</p><button className="primary" onClick={()=>setCaseOpen(!caseOpen)}>{caseOpen?"Скрыть вопросы":"Открыть разбор"} <ChevronRight size={17}/></button>{caseOpen&&<div className="case-questions"><h3>Алгоритм рассуждения</h3><ol><li>Какие жалобы и ожидания нужно уточнить?</li><li>Какие клинические данные необходимо собрать?</li><li>Какие дополнительные методы диагностики могут потребоваться?</li><li>Какие факторы будут влиять на выбор конструкции?</li></ol><p className="note">Это учебный сценарий, а не клиническая рекомендация для конкретного пациента.</p></div>}</div><div className="panel case-tip"><b>Правило ящера № 1</b><p>Сначала диагноз и прогноз опорных тканей — потом конструкция.</p></div></>}
    {page==="english"&&<><div className="page-intro"><div className="eyebrow">DENTAL ENGLISH / 03</div><h1>English <em>кабинет</em></h1><p>Ключевые термины ортопедической стоматологии.</p></div><div className="searchbox"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Найти термин или перевод..."/></div><div className="glossary">{glossary.filter(x=>x.join(" ").toLowerCase().includes(search.toLowerCase())).map((g,i)=><div className="term" key={g[0]}><div className="term-letter">{g[0][0]}</div><div><h3>{g[0]}</h3><b>{g[1]}</b><p>{g[2]}</p></div><button className="save-btn" onClick={()=>setProgress(p=>({...p,saved:p.saved.includes(g[0])?p.saved.filter(x=>x!==g[0]):[...p.saved,g[0]]}))}><Bookmark size={17} fill={progress.saved.includes(g[0])?"currentColor":"none"}/></button></div>)}</div></>}
    {page==="library"&&<><div className="page-intro"><div className="eyebrow">REFERENCE ROOM / 04</div><h1>Ящеротека</h1><p>Собрание опорных знаний и полезных материалов.</p></div><div className="library-grid"><div className="library-card"><BookOpen size={24}/><span>01 / ОСНОВА</span><h3>Терминология</h3><p>Ключевые понятия ортопедической стоматологии и определения.</p><button onClick={()=>setPage("academy")}>К учебным модулям <ChevronRight size={15}/></button></div><div className="library-card"><ClipboardList size={24}/><span>02 / АЛГОРИТМ</span><h3>Обследование</h3><p>Последовательность сбора анамнеза и клинической оценки.</p><button onClick={()=>{setActiveCourse("foundation");openLesson(courses[0].modules[3],0,courses[0])}}>Открыть тему <ChevronRight size={15}/></button></div><div className="library-card"><Languages size={24}/><span>03 / LANGUAGE</span><h3>Dental English</h3><p>Английские термины, перевод и краткое объяснение.</p><button onClick={()=>setPage("english")}>Открыть словарь <ChevronRight size={15}/></button></div><div className="library-card"><Brain size={24}/><span>04 / RETRIEVAL</span><h3>Активное повторение</h3><p>Проверь, что осталось в памяти после изучения материала.</p><button onClick={()=>setPage("quiz")}>Пройти тест <ChevronRight size={15}/></button></div></div></>}
    {page==="quiz"&&<><div className="page-intro"><div className="eyebrow">KNOWLEDGE CHECK / 05</div><h1>Проверка <em>знаний</em></h1><p>Небольшой тест по базовым понятиям ортопедической стоматологии.</p></div>{!quizFinished?<div className="quiz-card"><div className="quiz-progress"><span>ВОПРОС {quizIndex+1} / {quiz.length}</span><span>{Math.round((quizIndex+1)/quiz.length*100)}%</span></div><div className="big-progress"><i style={{width:`${(quizIndex+1)/quiz.length*100}%`}}/></div><h2>{quiz[quizIndex].q}</h2><div className="answers">{quiz[quizIndex].a.map((a,i)=><button key={i} className={answers[quizIndex]===i?"answer selected-answer": "answer"} onClick={()=>setAnswers({...answers,[quizIndex]:i})}><span>{String.fromCharCode(65+i)}</span>{a}</button>)}</div><div className="quiz-actions"><button className="secondary" disabled={quizIndex===0} onClick={()=>setQuizIndex(quizIndex-1)}>Назад</button>{quizIndex<quiz.length-1?<button className="primary" disabled={answers[quizIndex]===undefined} onClick={()=>setQuizIndex(quizIndex+1)}>Далее <ChevronRight size={16}/></button>:<button className="primary" disabled={Object.keys(answers).length!==quiz.length} onClick={finishQuiz}>Завершить тест <CheckCircle2 size={16}/></button>}</div></div>:<div className="result-card"><div className="result-icon"><Trophy size={30}/></div><div className="eyebrow">ТЕСТ ЗАВЕРШЁН</div><h2>{quiz.filter((q,i)=>answers[i]===q.correct).length} из {quiz.length}</h2><p>Твой результат сохранён на этом устройстве.</p>{quiz.map((q,i)=><div className="result-row" key={i}><span>{answers[i]===q.correct?<CheckCircle2 color="#55b88b"/>:<X color="#d47b65"/>}</span><div><b>{q.q}</b><p>{q.why}</p></div></div>)}<button className="primary" onClick={resetQuiz}><RotateCcw size={16}/> Пройти ещё раз</button></div>}</>}
    {page==="progress"&&<><div className="page-intro"><div className="eyebrow">YOUR PROGRESS / 06</div><h1>Твой <em>прогресс</em></h1><p>Отмечай изученные темы и возвращайся к сложным местам.</p></div><div className="stats-grid"><div className="stat"><span>ЗАВЕРШЕНО ТЕМ</span><b>{progress.done.length}</b><small>из {totalLessons}</small></div><div className="stat"><span>ОБЩИЙ ПРОГРЕСС</span><b>{percent}%</b><small>по программе</small></div><div className="stat"><span>ЛУЧШИЙ ТЕСТ</span><b>{progress.quizBest}/5</b><small>правильных ответов</small></div></div>{courses.map(c=><div className="progress-course" key={c.id}><div><b>{c.name}</b><span>{c.modules.reduce((n,m)=>n+m.lessons.filter((_,i)=>progress.done.includes(`${m.id}-${i}`)).length,0)} / {courseDone(c)} тем</span></div><div className="big-progress"><i style={{width:`${Math.round(c.modules.reduce((n,m)=>n+m.lessons.filter((_,i)=>progress.done.includes(`${m.id}-${i}`)).length,0)/courseDone(c)*100)}%`}}/></div></div>)}<button className="secondary reset" onClick={()=>{if(confirm("Сбросить прогресс на этом устройстве?"))setProgress({done:[],saved:[],quizBest:0})}}>Сбросить локальный прогресс</button></>}
   </main>
  </div>
  <nav className="mobile-nav">{nav.slice(0,5).map(([id,label,Icon])=><button key={id} className={page===id?"on":""} onClick={()=>setPage(id)}><Icon size={18}/><small>{label}</small></button>)}</nav>
  {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  <footer className="footer">ЦИРКОНИЕВЫЕ ЯЩЕРЫ <span>·</span> LEARN / PRACTICE / GROW</footer>
 </div>;
}
createRoot(document.getElementById("root")).render(<App/>);
