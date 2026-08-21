"use client";

import { useMemo, useState } from "react";
import { QUESTIONS, TYPE_CAPTIONS, TYPE_GROUPS } from "../lib/mbti";

type Screen="welcome"|"types"|"quiz"|"saving";

export default function Home(){
  const [screen,setScreen]=useState<Screen>("welcome");
  const [myType,setMyType]=useState("");
  const [current,setCurrent]=useState(0);
  const [answers,setAnswers]=useState<number[]>([]);
  const [error,setError]=useState("");
  const percent=Math.round(current/QUESTIONS.length*100);

  const progress=useMemo(()=>QUESTIONS.map((_,index)=>index<current?"done":index===current?"current":"future"),[current]);

  function begin(){if(!myType)return;setCurrent(0);setAnswers([]);setScreen("quiz");}

  async function choose(index:number){
    const next=[...answers];next[current]=index;setAnswers(next);
    if(current<QUESTIONS.length-1){window.setTimeout(()=>setCurrent(value=>value+1),180);return;}
    setScreen("saving");setError("");
    try{
      const response=await fetch("/api/results",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({myType,answers:next})});
      if(!response.ok) throw new Error("save failed");
      const result=await response.json() as {url:string};
      location.assign(result.url);
    }catch{
      setError("결과를 저장하지 못했어요. 잠시 후 다시 시도해주세요.");
    }
  }

  function back(){if(current===0)setScreen("types");else setCurrent(value=>value-1);}

  return <main className="home-shell">
    <header className="site-header"><button className="logo logo-button" onClick={()=>setScreen("welcome")}><span className="logo-mark">16</span><span>TYPE MATCH</span></button><span className="header-meta"><i/> MBTI LOVE PROFILING</span></header>

    {screen==="welcome"&&<section className="home-stage welcome-stage">
      <div className="hero-copy"><span className="kicker">RELATIONSHIP PROFILING TEST</span><h1>나와 맞는 사람은<br/><em>관계의 리듬</em>으로 찾는다.</h1><p>내 MBTI와 7가지 연애 상황을 함께 분석해요. 막연한 찰떡궁합 대신, 내가 실제로 편안함과 설렘을 느끼는 이상형 MBTI를 16가지 중 추천합니다.</p><div className="hero-action"><button className="primary-button" onClick={()=>setScreen("types")}>내 이상형 분석 시작하기 →</button><small>약 2분 · 16가지 맞춤 결과<br/>익명으로 안전하게 저장</small></div></div>
      <div className="orbit" aria-hidden="true"><div className="orbit-ring ring-one"/><div className="orbit-ring ring-two"/><div className="heart-core">♥</div><span className="orbit-tag tag-a"><b>E · I</b> ENERGY</span><span className="orbit-tag tag-b"><b>S · N</b> VIEW</span><span className="orbit-tag tag-c"><b>T · F</b> CARE</span><span className="orbit-tag tag-d"><b>J · P</b> PACE</span></div>
      <div className="step-strip"><span><b>01</b> MY MBTI</span><span><b>02</b> 7 SCENES</span><span><b>03</b> IDEAL MATCH</span></div>
    </section>}

    {screen==="types"&&<section className="home-stage type-stage">
      <div className="section-title"><span className="kicker">STEP 01 · MY TYPE</span><h1>먼저, 나의 MBTI를<br/>선택해 주세요.</h1><p>내 유형은 기본 궁합에, 이후 답변은 실제로 원하는 관계 방식에 반영됩니다.</p></div>
      <div className="type-groups">{TYPE_GROUPS.map(group=><article className="type-group" key={group.name}><header><b>{group.name}</b><span>{group.code}</span></header><div>{group.types.map(type=><button key={type} className={myType===type?"selected":""} onClick={()=>setMyType(type)}><strong>{type}</strong><small>{TYPE_CAPTIONS[type]}</small></button>)}</div></article>)}</div>
      <div className="type-footer"><p>{myType?<><b>{myType}</b> · {TYPE_CAPTIONS[myType]}</>:"아직 선택하지 않았어요."}</p><button className="primary-button" disabled={!myType} onClick={begin}>이 MBTI로 시작하기 →</button></div>
    </section>}

    {screen==="quiz"&&<section className="home-stage quiz-stage">
      <aside><span>MY BASE TYPE</span><h2>{myType}</h2><p>{TYPE_CAPTIONS[myType]}</p><ol>{progress.map((status,index)=><li key={index} className={status}><i>{status==="done"?"✓":index+1}</i><span>RELATION SCENE {String(index+1).padStart(2,"0")}</span></li>)}</ol></aside>
      <div className="quiz-card"><header><span>QUESTION {String(current+1).padStart(2,"0")} / 07</span><b>{percent}% COMPLETE</b></header><div className="mobile-progress"><i style={{width:`${percent}%`}}/></div><h1>{QUESTIONS[current].title}</h1><div className="answer-grid">{QUESTIONS[current].answers.map((answer,index)=><button key={answer.text} className={answers[current]===index?"selected":""} onClick={()=>choose(index)}><i>{String.fromCharCode(65+index)}</i><span>{answer.text}</span></button>)}</div><footer><button onClick={back}>← 이전으로</button><span>선택하면 자동으로 다음 질문으로 이동해요.</span></footer></div>
    </section>}

    {screen==="saving"&&<section className="home-stage saving-stage"><div className="loader"><i/><i/><i/></div><span className="kicker">ANALYZING 16 TYPES</span><h1>관계의 리듬을<br/>분석하고 있어요.</h1><p>내 MBTI와 7개 답변을 조합해 가장 잘 맞는 이상형을 찾는 중이에요.</p>{error&&<><p className="error-text">{error}</p><button className="primary-button" onClick={()=>{setScreen("quiz");setCurrent(QUESTIONS.length-1)}}>다시 시도하기</button></>}</section>}
  </main>;
}
