import{e as o,j as e,h as c,B as l,A as x,F as d,x as m,g as p}from"./index-CL5lRe_D.js";import{C as h}from"./check-circle-2-CqbYcCQb.js";const g=[{id:"oa-1",category:"계정 관리",title:"수강생 계정 등록 방법",content:`수강생 계정은 두 가지 방법으로 등록할 수 있습니다.

① 직접 입력
- 좌측 메뉴 > 수강생 관리 > [수강생 추가] 버튼 클릭
- 아이디, 이름, 비밀번호, 소속, 기수 입력 후 저장

② CSV 파일 업로드 (다수 등록 시 권장)
- [엑셀/CSV 업로드] 버튼 클릭
- 템플릿 다운로드 후 양식에 맞게 작성
- CSV 형식: username, password, name, department, cohort
- 작성 완료된 파일 업로드

※ 비밀번호 초기값은 pass1234로 설정하는 것을 권장합니다.`},{id:"oa-2",category:"계정 관리",title:"강사 계정 등록 및 권한 설정",content:`강사 계정 등록 방법

- 좌측 메뉴 > 강사 관리 > [강사 추가] 버튼 클릭
- 아이디, 이름, 비밀번호, 소속 입력 후 저장

수강생 관리 권한 부여
- 강사 목록에서 해당 강사의 [수강생관리권한] 버튼 클릭
- "권한 없음" → "권한 있음"으로 전환
- 권한이 부여된 강사는 수강생 추가·수정·삭제가 가능합니다.`},{id:"oa-3",category:"요금제",title:"요금제 및 계약 안내",content:`KICS 요금제 안내 (연간 구독)

- 10인: 연 500,000원 (10명 이하)
- 20인: 연 1,000,000원 (20명 이하)
- 30인: 연 1,500,000원 (30명 이하)
- 40인: 연 2,000,000원 (40명 이하)
- 50인: 연 2,500,000원 (50명 이하)
- 맞춤형: 50명 초과 시 협의

계약 갱신은 계약 만료 30일 전에 안내됩니다.
갱신 문의: kics@example.com`},{id:"oa-4",category:"운영",title:"수강생이 접속이 안 된다고 할 때",content:`수강생 접속 문제 해결 방법

1. 아이디/비밀번호 확인
   - 수강생 관리 목록에서 해당 수강생의 아이디와 비밀번호 확인
   - 비밀번호 재설정: 수강생 정보 수정에서 새 비밀번호 입력

2. 브라우저 문제
   - 크롬 브라우저 사용 권장
   - 시크릿 창(Ctrl+Shift+N)에서 접속 시도

3. 그래도 해결 안 될 경우
   - kics@example.com 으로 문의`}],j=[{id:"in-1",category:"시나리오",title:"시나리오 등록 방법",content:`시나리오는 수강생이 사건 접수 시 선택하는 수사 시나리오입니다.

등록 방법
- 좌측 메뉴 > 시나리오 등록 클릭
- 슬롯 선택: 시나리오 A / B / C 중 하나 선택
- 시나리오명, 대표 죄명 입력
- 활용할 서식 선택 (기본 8종에서 추가/삭제 가능)
- 시나리오 내용 입력 (직접 입력 또는 파일 업로드)
- 증거자료 업로드 (수강생이 참고할 자료)
- 모범답안 업로드 (결재 완료 후 공개)
- [시나리오 등록 완료] 버튼 클릭

※ 등록된 시나리오는 수강생 사건 접수 화면에 즉시 반영됩니다.`},{id:"in-2",category:"전자결재",title:"수강생 제출 서류 결재 방법",content:`수강생이 서류를 제출하면 결재대기 목록에 나타납니다.

결재 방법
1. 좌측 메뉴 > 결재대기 클릭
2. 결재할 서류의 [결재하기] 버튼 클릭
3. 결재 화면에서 서류 정보 확인
4. 처리 구분 선택: 승인 또는 반려
5. 결재(평가)의견 입력 (수강생에게 전달됨)
6. [결재(평가) 완료] 버튼 클릭

반려 시
- 반려 사유 선택 필수
- 수강생은 결재완료함에서 반려 사유와 평가의견 확인 가능
- 수강생이 서류 수정 후 재제출 가능`},{id:"in-3",category:"전자결재",title:"결재(평가)의견 작성 요령",content:`결재(평가)의견은 수강생에게 전달되는 피드백입니다.

작성 요령
- 서류의 잘된 점과 보완할 점을 구체적으로 기재
- 법령 조문 인용 시 정확한 조항 명시
- 실제 수사 현장에서 필요한 실무 조언 포함

예시 (범죄인지서)
"인지 경위가 구체적으로 기재되었습니다. 다만 피의사실 요지에서 
범행 일시와 장소를 좀 더 명확히 특정하고, 의료법 제33조 제2항 
위반 여부에 대한 판단 근거를 추가로 기재하기 바랍니다."`},{id:"in-4",category:"진도 현황",title:"수강생 진도 현황 확인",content:`수강생별 서류 작성 현황을 한눈에 확인할 수 있습니다.

- 좌측 메뉴 > 진도 현황 클릭
- 수강생 카드 클릭 시 사건별·서식별 상태 확인

서식 상태 표시
- 미작성: 아직 작성하지 않은 서식
- 작성중: 임시저장된 서식
- 제출: 결재 대기 중인 서식
- 승인: 결재 완료된 서식
- 반려: 반려된 서식 (재제출 필요)`},{id:"in-5",category:"운영",title:"수강생이 서류를 잘못 제출했을 때",content:`수강생이 서류를 잘못 제출한 경우 두 가지 방법이 있습니다.

방법 1: 결재 반려
- 결재대기에서 해당 서류를 반려 처리
- 반려 사유에 "내용 오류" 선택
- 평가의견에 수정 사항 구체적 기재
- 수강생이 수정 후 재제출

방법 2: 수강생이 직접 회수
- 결재 대기 상태에서 수강생이 직접 회수 가능
- 결재현황 > 해당 서류 > [회수] 버튼`}],N=({item:t})=>{const[s,r]=m.useState(!1);return e.jsxs("div",{className:"border border-[#DDD] rounded overflow-hidden",children:[e.jsxs("button",{onClick:()=>r(i=>!i),className:"w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#F5F7FA] transition-colors",children:[e.jsx(h,{size:14,className:"text-navy shrink-0"}),e.jsx("span",{className:"flex-1 text-sm font-medium text-navy",children:t.title}),e.jsx(p,{size:14,className:`text-[#AAA] transition-transform ${s?"rotate-180":""}`})]}),s&&e.jsx("div",{className:"px-4 py-3 border-t border-[#EEE] bg-[#FAFAFA]",children:e.jsx("pre",{className:"text-xs text-[#333] whitespace-pre-wrap font-sans leading-relaxed",children:t.content})})]})},u=()=>{const t=o(),s=t==="org_admin"?g:j,r=t==="org_admin"?"기관관리자 사용방법":"강사 사용방법",i=[...new Set(s.map(a=>a.category))];return e.jsxs("div",{className:"p-4 max-w-3xl space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-1 text-xs text-[#888]",children:[e.jsx("span",{children:t==="org_admin"?"기관관리자":"강사"}),e.jsx(c,{size:11}),e.jsx("span",{className:"text-navy font-medium",children:"사용방법 안내"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(l,{size:18,className:"text-navy"}),e.jsx("h1",{className:"text-base font-bold text-navy",children:r})]}),e.jsxs("div",{className:"p-3 bg-blue-50 border border-blue-200 rounded flex items-start gap-2",children:[e.jsx(x,{size:14,className:"text-blue-600 shrink-0 mt-0.5"}),e.jsxs("p",{className:"text-xs text-blue-800",children:["궁금한 점이 있으시면 ",e.jsx("strong",{children:"kics@example.com"})," 으로 문의해주세요. 시스템 관리자가 신속히 답변해드립니다."]})]}),i.map(a=>e.jsxs("div",{className:"space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(d,{size:13,className:"text-navy"}),e.jsx("span",{className:"text-xs font-bold text-navy",children:a})]}),s.filter(n=>n.category===a).map(n=>e.jsx(N,{item:n},n.id))]},a))]})};export{u as default};
