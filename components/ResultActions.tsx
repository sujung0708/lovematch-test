"use client";

import Link from "next/link";

export default function ResultActions({myType,idealType,name}:{myType:string;idealType:string;name:string}){
  async function share(){
    const text=`[TYPE MATCH 16] ${myType}인 나의 맞춤 이상형은 ${idealType}, '${name}'!`;
    try{
      if(navigator.share) await navigator.share({title:"TYPE MATCH 16 결과",text,url:location.href});
      else {await navigator.clipboard.writeText(`${text}\n${location.href}`);alert("결과 링크가 복사됐어요.");}
    }catch(error){if(error instanceof Error&&error.name!=="AbortError") alert("공유하지 못했어요. 다시 시도해주세요.");}
  }
  return <div className="result-actions">
    <button className="primary-button" onClick={share}>결과 공유하기</button>
    <Link className="outline-button link-button" href="/">나도 테스트하기</Link>
  </div>;
}
