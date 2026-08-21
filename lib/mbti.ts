export const TYPE_GROUPS = [
  { name: "분석형", code: "NT · ANALYSTS", types: ["INTJ", "INTP", "ENTJ", "ENTP"] },
  { name: "외교형", code: "NF · DIPLOMATS", types: ["INFJ", "INFP", "ENFJ", "ENFP"] },
  { name: "관리자형", code: "SJ · SENTINELS", types: ["ISTJ", "ISFJ", "ESTJ", "ESFJ"] },
  { name: "탐험가형", code: "SP · EXPLORERS", types: ["ISTP", "ISFP", "ESTP", "ESFP"] },
] as const;

export const ALL_TYPES = TYPE_GROUPS.flatMap((group) => group.types) as readonly string[];

export const TYPE_CAPTIONS: Record<string, string> = {
  ISTJ: "기준이 분명한 신뢰형", ISFJ: "세심한 배려형", INFJ: "깊이 있는 통찰형", INTJ: "미래를 설계하는 전략형",
  ISTP: "담백한 해결형", ISFP: "조용한 감성형", INFP: "진심을 중시하는 낭만형", INTP: "호기심 많은 탐구형",
  ESTP: "과감한 행동형", ESFP: "밝은 표현형", ENFP: "가능성을 보는 영감형", ENTP: "재치 있는 아이디어형",
  ESTJ: "분명한 책임형", ESFJ: "따뜻한 케어형", ENFJ: "성장을 돕는 응원형", ENTJ: "목표 지향 리더형",
};

export type Profile = {
  name: string;
  role: string;
  summary: string;
  tags: string[];
  strengths: string[];
  watch: string;
  date: string;
};

export const PROFILES: Record<string, Profile> = {
  ISTJ: { name:"조용한 약속 수호자", role:"CONSISTENT REALIST", summary:"말보다 꾸준한 행동으로 마음을 증명하는 사람. 정해진 약속과 관계의 기준을 가볍게 넘기지 않아 함께할수록 신뢰가 단단해져요.", tags:["일관성","책임감","현실적인 배려"], strengths:["연락과 약속의 기준이 일정해요","필요한 순간 현실적인 도움을 줘요","관계를 오래 지키려는 책임감이 있어요"], watch:"표현이 담백해 애정이 부족하다고 느낄 수 있어요. 원하는 표현을 추측하게 하기보다 구체적으로 말해보세요.", date:"미리 예약한 전시와 맛집처럼 동선이 안정적이고 대화할 여유가 있는 데이트." },
  ISFJ: { name:"세심한 마음 기록가", role:"GENTLE CAREGIVER", summary:"무심코 말한 취향과 컨디션까지 기억해주는 사람. 과한 이벤트보다 일상의 작은 돌봄으로 편안한 사랑을 만들어요.", tags:["세심함","안정감","따뜻한 돌봄"], strengths:["사소한 취향과 기분 변화를 기억해요","말과 행동에서 다정함이 꾸준해요","둘만의 편안한 일상을 소중히 여겨요"], watch:"서로 배려하느라 속마음을 늦게 꺼낼 수 있어요. 괜찮다고 넘기기 전에 작은 서운함부터 말해보세요.", date:"좋아하는 메뉴를 함께 만들고 오래된 영화를 보는 포근한 집데이트." },
  INFJ: { name:"마음의 결을 읽는 통찰가", role:"DEEP CONNECTION MAKER", summary:"겉으로 드러난 말보다 그 안의 감정과 의미를 이해하려는 사람. 가치관과 미래에 관한 깊은 대화로 연결돼요.", tags:["공감","깊은 대화","진정성"], strengths:["감정을 판단하기보다 이해하려 해요","관계의 방향을 진지하게 고민해요","둘만의 깊은 대화를 소중히 여겨요"], watch:"상대 마음을 너무 깊게 추측하면 오해가 생길 수 있어요. 해석보다 직접 확인하는 질문이 좋아요.", date:"조용한 독립서점과 카페를 이어가며 서로의 생각을 천천히 나누는 데이트." },
  INTJ: { name:"미래를 함께 설계하는 전략가", role:"VISIONARY PARTNER", summary:"감정에만 머물지 않고 둘의 미래와 현실적인 방법까지 함께 설계하는 사람. 독립성과 목표를 존중해요.", tags:["독립성","미래 설계","신뢰"], strengths:["관계 문제를 구조적으로 해결해요","목표와 혼자만의 시간을 존중해요","한번 정한 관계에 깊게 몰입해요"], watch:"해결책이 감정보다 먼저 나오면 차갑게 느껴질 수 있어요. 조언 전에 공감이 필요한지 확인해보세요.", date:"취향이 분명한 전시를 본 뒤 앞으로 해보고 싶은 일을 이야기하는 데이트." },
  ISTP: { name:"담백한 현실 해결사", role:"CALM PROBLEM SOLVER", summary:"말을 꾸미기보다 필요한 순간 행동으로 돕는 사람. 서로를 구속하지 않으면서도 위기에는 믿고 기댈 수 있어요.", tags:["독립성","침착함","실용적인 도움"], strengths:["감정적인 상황에도 침착해요","각자의 시간과 경계를 존중해요","필요할 때 빠르게 문제를 해결해요"], watch:"혼자 정리하는 시간이 길어지면 회피로 보일 수 있어요. 언제 다시 이야기할지 약속해보세요.", date:"드라이브나 공방 체험처럼 말과 활동이 자연스럽게 섞이는 데이트." },
  ISFP: { name:"취향을 나누는 감성 큐레이터", role:"SENSITIVE ROMANTIC", summary:"분위기와 감정을 섬세하게 느끼는 사람. 서로의 취향을 존중하고 부담 없는 다정함으로 사랑을 표현해요.", tags:["감수성","자유로움","부드러운 표현"], strengths:["내 취향과 감정을 존중해요","작은 순간을 특별하게 만들어요","강요하지 않는 배려를 해요"], watch:"갈등을 피하려고 마음을 숨기면 갑자기 거리가 멀어질 수 있어요. 불편함을 작을 때 표현해보세요.", date:"사진을 찍으며 골목을 걷고 취향에 맞는 작은 공간을 발견하는 데이트." },
  INFP: { name:"진심을 오래 간직하는 낭만가", role:"AUTHENTIC DREAMER", summary:"겉으로 보이는 조건보다 진심과 관계의 의미를 중요하게 여기는 사람. 나다운 모습을 안전하게 보여줄 수 있어요.", tags:["진정성","낭만","가치관"], strengths:["감정과 가치관을 섬세하게 존중해요","의미 있는 추억을 잘 만들어요","있는 그대로의 모습을 받아들여요"], watch:"마음속 기대가 커지면 현실과의 차이에 실망할 수 있어요. 원하는 관계를 구체적인 행동으로 합의해보세요.", date:"서점에서 서로에게 책을 골라주고 조용한 카페에서 긴 편지를 읽는 데이트." },
  INTP: { name:"대화할수록 빠져드는 탐구자", role:"CURIOUS THINKING MATE", summary:"당연한 것도 새롭게 질문하며 대화의 세계를 넓혀주는 사람. 감정적 압박 없이 생각과 독립성을 존중해요.", tags:["호기심","지적 대화","자율성"], strengths:["새로운 관점으로 대화를 확장해요","다른 생각을 흥미롭게 받아들여요","각자의 몰입 시간을 존중해요"], watch:"감정을 분석 대상으로만 다루면 거리감이 생길 수 있어요. 정답 전에 상대 감정을 확인해주세요.", date:"과학관이나 독특한 전시를 본 뒤 엉뚱한 주제로 이야기하는 데이트." },
  ESTP: { name:"일상을 깨우는 액션 메이커", role:"BOLD EXPERIENCE MAKER", summary:"생각만 하기보다 바로 움직여 평범한 하루를 사건으로 만드는 사람. 유쾌한 에너지와 솔직한 표현이 매력이에요.", tags:["행동력","유쾌함","현재의 즐거움"], strengths:["망설이는 순간 먼저 행동해요","솔직하고 시원하게 표현해요","새로운 경험을 만드는 데 능숙해요"], watch:"빠른 해결과 즉흥성이 가볍게 느껴질 수 있어요. 중요한 약속은 말로 분명히 확인하세요.", date:"당일 떠나는 근교 여행이나 몸을 움직이는 액티비티 데이트." },
  ESFP: { name:"애정을 아끼지 않는 햇살", role:"WARM MOOD MAKER", summary:"좋아하는 마음을 말과 표정, 행동으로 풍성하게 보여주는 사람. 함께 있는 순간의 정서적 온도를 높여줘요.", tags:["표현력","친근함","즐거운 에너지"], strengths:["좋아하는 마음을 분명히 표현해요","분위기를 밝게 전환해요","함께한 순간을 즐겁게 만들어요"], watch:"분위기를 먼저 풀다 중요한 문제가 넘어갈 수 있어요. 웃음 뒤 해결할 핵심도 확인하세요.", date:"공연이나 축제를 즐긴 뒤 사진과 음식으로 하루를 마무리하는 데이트." },
  ENFP: { name:"설렘을 키우는 영감 충전소", role:"INSPIRING EXPLORER", summary:"내 안의 가능성을 발견하고 새로운 세계로 데려가는 사람. 자유로운 대화와 풍부한 표현으로 설렘과 성장감을 줘요.", tags:["영감","표현","새로운 가능성"], strengths:["장점과 가능성을 적극적으로 발견해요","감정과 애정을 생생하게 표현해요","새로운 경험을 계속 제안해요"], watch:"아이디어와 감정의 속도가 빨라 약속이 흐려질 수 있어요. 중요한 기준은 간단히 기록해두세요.", date:"계획의 절반만 정하고 흥미로운 공간을 즉흥적으로 이어가는 데이트." },
  ENTP: { name:"지루할 틈 없는 티키타카", role:"PLAYFUL IDEA SPARK", summary:"새로운 관점과 재치 있는 대화로 자극을 주는 사람. 연인인 동시에 가장 재미있는 토론 상대가 되어줘요.", tags:["티키타카","재치","새로운 관점"], strengths:["대화에 유머와 관점을 더해요","새로운 시도를 두려워하지 않아요","상대를 독립적인 사람으로 존중해요"], watch:"재미로 시작한 토론이 감정 싸움이 될 수 있어요. 공감을 원하는 순간에는 논쟁을 멈춰주세요.", date:"팝업스토어나 이색 전시를 돌며 서로의 취향을 유쾌하게 평가하는 데이트." },
  ESTJ: { name:"관계를 지탱하는 든든한 리더", role:"RELIABLE ORGANIZER", summary:"말한 계획을 실제 행동으로 옮기고 관계의 현실적 기반을 만드는 사람. 분명한 태도와 책임감이 안정감을 줘요.", tags:["책임감","추진력","분명한 태도"], strengths:["관계 방향을 애매하게 미루지 않아요","계획을 실제 행동으로 옮겨요","필요한 순간 든든하게 앞장서요"], watch:"빠른 판단과 기준이 통제로 느껴질 수 있어요. 결정 전에 서로의 방식과 속도를 물어보세요.", date:"맛집과 활동을 효율적으로 연결한 완성도 높은 하루 코스 데이트." },
  ESFJ: { name:"사랑을 행동으로 보여주는 케어러", role:"DEVOTED HEART KEEPER", summary:"상대가 사랑받고 있다는 사실을 일상에서 자주 확인시켜주는 사람. 관계와 소중한 순간을 꼼꼼히 챙겨요.", tags:["애정 표현","세심한 케어","관계 중심"], strengths:["기념일과 중요한 순간을 챙겨요","애정 표현을 아끼지 않아요","관계를 적극적으로 돌봐요"], watch:"서로의 반응을 지나치게 확인하면 부담이 될 수 있어요. 애정과 연락 횟수를 동일하게 보지 마세요.", date:"좋아하는 음식을 먹고 작은 선물이나 사진으로 추억을 남기는 데이트." },
  ENFJ: { name:"서로의 성장을 돕는 응원가", role:"EMPATHIC GROWTH PARTNER", summary:"내 감정을 잘 읽으면서 더 나은 방향으로 나아갈 힘을 주는 사람. 따뜻한 공감과 적극적인 표현을 함께 보여줘요.", tags:["공감","응원","관계의 성장"], strengths:["말하지 못한 감정을 살펴요","목표와 가능성을 적극적으로 응원해요","관계 문제를 함께 풀려 해요"], watch:"서로를 위해 애쓰다 한쪽이 감정까지 책임질 수 있어요. 도움의 범위를 구분해보세요.", date:"함께 배우는 클래스 후 서로의 계획과 요즘 고민을 나누는 데이트." },
  ENTJ: { name:"미래를 현실로 만드는 리더", role:"AMBITIOUS LIFE PARTNER", summary:"둘의 가능성을 구체적인 계획과 행동으로 연결하는 사람. 각자의 목표를 존중하면서 더 큰 미래를 함께 만들어요.", tags:["목표","추진력","상호 성장"], strengths:["관계의 미래를 구체적으로 설계해요","목표를 실질적인 행동으로 지원해요","문제를 회피하지 않고 해결해요"], watch:"효율과 해결을 우선하면 감정이 뒤로 밀릴 수 있어요. 결론 전에 마음을 충분히 들어주세요.", date:"새로운 공간을 경험하고 앞으로 이루고 싶은 목표를 나누는 데이트." },
};

export type WeightMap = Partial<Record<"E"|"I"|"S"|"N"|"T"|"F"|"J"|"P", number>>;

export const QUESTIONS = [
  { title:"지친 한 주가 끝난 금요일 밤, 연인이 제안해줬으면 하는 데이트는?", answers:[
    {text:"사람 많은 신상 공간으로 나가 즉흥적으로 놀기",w:{E:3,P:2,S:1}}, {text:"둘만 있는 편안한 공간에서 영화와 야식 즐기기",w:{I:3,J:2,S:1}},
    {text:"조용한 전시를 보고 카페에서 깊은 대화 나누기",w:{I:2,N:3,F:1}}, {text:"미리 정한 근교 코스를 알차게 돌고 돌아오기",w:{E:1,J:3,S:2}} ]},
  { title:"나에게 가장 안정감을 주는 연락 방식은?", answers:[
    {text:"사진과 농담을 수시로 주고받는 빠른 티키타카",w:{E:2,F:2,P:2}}, {text:"바빠도 정해진 시간에는 꼭 안부를 묻는 꾸준함",w:{I:1,J:3,F:2}},
    {text:"횟수보다 서로의 생각을 깊이 나누는 긴 대화",w:{I:2,N:3,F:1}}, {text:"필요한 내용과 해결책을 분명하게 공유하는 연락",w:{T:3,J:2,I:1}} ]},
  { title:"서운한 일이 생겼을 때, 상대가 가장 먼저 해줬으면 하는 행동은?", answers:[
    {text:"내 감정을 충분히 공감하고 편하게 말하도록 기다려주기",w:{F:3,I:1,P:2}}, {text:"문제 원인을 정리하고 다시 생기지 않을 방법 찾기",w:{T:3,J:2,S:1}},
    {text:"잠깐 각자 생각한 뒤 차분하게 다시 이야기하기",w:{I:2,T:1,P:2,F:1}}, {text:"피하지 않고 바로 만나 솔직하게 풀어버리기",w:{E:2,F:2,J:2}} ]},
  { title:"둘이 여행을 준비할 때 가장 마음이 편한 방식은?", answers:[
    {text:"숙소와 이동, 맛집까지 미리 예약한 확실한 계획",w:{J:3,S:2,T:1}}, {text:"큰 방향만 정하고 그날 기분에 따라 움직이기",w:{P:3,N:2,F:1}},
    {text:"현지에서 즉흥적으로 재밌는 곳을 발견하기",w:{P:3,E:2,S:1}}, {text:"서로 하고 싶은 것을 나눠 번갈아 코스 정하기",w:{J:1,P:1,F:2,I:1,N:1}} ]},
  { title:"처음 만난 사람에게 가장 강하게 끌리는 순간은?", answers:[
    {text:"낯선 자리에서도 분위기를 밝게 이끌고 표현할 때",w:{E:3,F:2,P:1}}, {text:"말을 많이 하지 않아도 내 이야기를 세심하게 들을 때",w:{I:3,F:2,J:1}},
    {text:"복잡한 상황을 침착하고 능숙하게 해결할 때",w:{T:3,J:2,S:1}}, {text:"남들과 다른 취향과 독특한 생각을 보여줄 때",w:{N:3,P:2,I:1}} ]},
  { title:"연인과 미래를 이야기할 때 가장 중요하게 느껴지는 것은?", answers:[
    {text:"돈과 생활 방식까지 포함한 구체적이고 현실적인 계획",w:{J:3,S:2,T:1}}, {text:"평범한 날에도 서로를 돌보는 안정적인 일상",w:{F:3,S:2,J:1}},
    {text:"각자가 꿈꾸는 삶과 앞으로의 가능성에 관한 대화",w:{N:3,F:2,P:1}}, {text:"연애 중에도 각자의 목표와 혼자만의 시간을 지키기",w:{I:2,N:2,T:1,P:1}} ]},
  { title:"내 이상형에게 반드시 있었으면 하는 단 하나의 매력은?", answers:[
    {text:"함께 있으면 어떤 순간도 재미있어지는 에너지",w:{E:2,P:2,N:1,F:1}}, {text:"기분에 따라 달라지지 않는 태도와 신뢰",w:{J:3,S:1,I:1,T:1}},
    {text:"내 마음을 안전하게 꺼낼 수 있는 공감 능력",w:{F:3,N:1,I:1,J:1}}, {text:"서로의 세계를 존중하게 만드는 지성과 독립성",w:{T:3,I:1,N:2}} ]},
] as const;

export const AXES = [
  {a:"E",b:"I",label:"관계 에너지"}, {a:"S",b:"N",label:"대화와 인식"}, {a:"T",b:"F",label:"위로와 판단"}, {a:"J",b:"P",label:"관계의 리듬"},
] as const;

export type AxisTotals = Record<"E"|"I"|"S"|"N"|"T"|"F"|"J"|"P", number>;

export function getTotals(answers:number[]):AxisTotals {
  const totals:AxisTotals={E:0,I:0,S:0,N:0,T:0,F:0,J:0,P:0};
  answers.forEach((answerIndex, questionIndex)=>{
    const answer=QUESTIONS[questionIndex]?.answers[answerIndex];
    if(!answer) return;
    Object.entries(answer.w).forEach(([letter,value])=>totals[letter as keyof AxisTotals]+=value as number);
  });
  return totals;
}

export function axisShare(totals:AxisTotals,a:keyof AxisTotals,b:keyof AxisTotals){const sum=totals[a]+totals[b];return sum?totals[a]/sum:.5;}

function baseCompatibility(myType:string,candidate:string){
  return (candidate[0]!==myType[0]?2.4:1.2)+(candidate[1]===myType[1]?2:.7)+(candidate[2]!==myType[2]?2.2:1.1)+(candidate[3]!==myType[3]?1.8:1);
}

export function rankTypes(myType:string,answers:number[],totals=getTotals(answers)){
  const finalWeights=QUESTIONS.at(-1)!.answers[answers.at(-1) ?? 0].w as WeightMap;
  return ALL_TYPES.map(candidate=>{
    let score=baseCompatibility(myType,candidate);
    AXES.forEach((axis,index)=>{const share=axisShare(totals,axis.a,axis.b);score+=(candidate[index]===axis.a?share:1-share)*10;});
    Object.entries(finalWeights).forEach(([letter,value])=>{if(candidate.includes(letter))score+=(value ?? 0)*.18;});
    return {type:candidate,score};
  }).sort((a,b)=>b.score-a.score||a.type.localeCompare(b.type));
}

export function pairInsights(my:string,ideal:string){
  const rows:{axis:string;text:string}[]=[];
  rows.push({axis:`ENERGY · ${my[0]}${my[0]===ideal[0]?"":"↔"}${my[0]===ideal[0]?"":ideal[0]}`,text:my[0]===ideal[0]?(ideal[0]==="E"?"표현과 활동의 속도가 닮아 관계의 온도가 빠르게 올라가요.":"조용히 쉬는 시간을 이해해 부담 없는 친밀감을 만들어요."):(ideal[0]==="E"?"이상형의 적극성이 관계에 활기를 더하고, 당신은 그 에너지에 깊이를 보태요.":"이상형의 차분함이 관계의 속도를 조절하고 편안한 쉼을 줘요.")});
  rows.push({axis:`VIEW · ${my[1]}${my[1]===ideal[1]?"":"↔"}${my[1]===ideal[1]?"":ideal[1]}`,text:my[1]===ideal[1]?(ideal[1]==="N"?"가능성과 의미를 보는 방식이 닮아 가치관 대화가 자연스러워요.":"현실과 디테일을 보는 기준이 비슷해 일상의 합이 안정적이에요."):(ideal[1]==="N"?"이상형이 익숙한 일상에 새로운 관점과 가능성을 더해줘요.":"이상형이 떠오른 아이디어를 현실적인 행동으로 연결해줘요.")});
  rows.push({axis:`CARE · ${my[2]}${my[2]===ideal[2]?"":"↔"}${my[2]===ideal[2]?"":ideal[2]}`,text:my[2]===ideal[2]?(ideal[2]==="F"?"감정을 중요하게 보는 기준이 닮아 정서적 공감이 빨라요.":"문제를 담백하게 바라봐 갈등을 효율적으로 풀기 쉬워요."):(ideal[2]==="F"?"이상형이 논리 뒤에 숨은 마음까지 챙겨 관계의 온도를 높여줘요.":"이상형이 감정에 휩쓸린 순간 해결 방향을 잡아줘요.")});
  rows.push({axis:`PACE · ${my[3]}${my[3]===ideal[3]?"":"↔"}${my[3]===ideal[3]?"":ideal[3]}`,text:my[3]===ideal[3]?(ideal[3]==="J"?"약속과 계획의 밀도가 비슷해 안정적인 리듬을 만들어요.":"여유와 즉흥성을 함께 즐겨 연애가 답답한 규칙이 되지 않아요."):(ideal[3]==="J"?"이상형이 약속과 계획을 잡아 관계에 안정감을 줘요.":"이상형이 계획 사이에 여백과 즉흥성을 더해줘요.")});
  return rows;
}
