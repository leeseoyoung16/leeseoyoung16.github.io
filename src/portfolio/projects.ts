export type ProjectLink = { label: string; href: string; note?: string };
type Point = { label: string; text: string };
type Asset = { src: string; alt: string; width: number; height: number; caption?: string };
export type ProjectSection = {
  title: string;
  intro?: string;
  quote?: string;
  points?: readonly Point[];
  flow?: readonly Point[];
  metrics?: { caption: string; before: string; after: string; rows: readonly { label: string; before: string; after: string }[] };
  architecture?: {
    services: readonly Point[];
    registry: Point;
    connections: readonly Point[];
  };
  links?: readonly ProjectLink[];
};
export type FeatureGroup = { audience: string; items: readonly Point[] };
export type PortfolioProject = {
  slug: string;
  name: string;
  subtitle: string;
  subtitleLang?: "en";
  description: string;
  role: string;
  period: string;
  context: string;
  preview?: Asset;
  heroImage?: Asset;
  thumbnail?: Asset;
  video?: { file: string; poster: string; description: string };
  demo: ProjectLink;
  store?: ProjectLink;
  repository: string;
  readme: string;
  stack: readonly string[];
  overview: string;
  features: readonly FeatureGroup[];
  sections: readonly ProjectSection[];
};

const github = "https://github.com/leeseoyoung16";
const babpul = `${github}/babpul-portfolio`;
const ownerCommit = "53db8960ace5942c8796cc2ec402bb6f2647f37d";
const payCommit = "922c6cdf1241900603a7e589ca9f5444160c9788";
const aiPath = "store-ai-service/src";
const payPath = "order-service/src";
const f1 = `${github}/f1_betting`;
const f1Java = `${f1}/blob/main/src/main/java/com/wowa/f1betting`;
const itda = `${github}/Itda`;
const itdaJava = `${itda}/blob/master/src/main/java/com/simba/project01`;

export const projectAsset = (file: string) => `${import.meta.env.BASE_URL}projects/${file}`;

export const projects: readonly PortfolioProject[] = [
  {
    slug: "babpul", name: "밥플", subtitle: "Babpul", subtitleLang: "en",
    description: "시간표에서 공강이 겹치는 밥 친구를 찾고, 학식까지 미리 주문하는 캠퍼스 앱",
    role: "PM · 백엔드 리드", period: "2025.09–2026.09", context: "교내 캡스톤디자인 최우수상(2025)·우수상(2026) · Google Play 배포 (현재 서버 운영 종료)",
    heroImage: { src: "babpul-demo.gif", alt: "밥플 앱 시연 화면", width: 400, height: 225 },
    thumbnail: { src: "babpul-thumb.webp", alt: "", width: 640, height: 357 },
    demo: { label: "앱 시연", href: "https://youtu.be/plEzpADk9tQ" },
    store: { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.bappul.app", note: "서버 운영이 종료되어 지금은 앱 기능을 쓸 수 없어요." },
    repository: babpul, readme: `${babpul}/blob/main/README.md`,
    stack: ["Java 17", "Spring Boot", "Spring Cloud Eureka", "OpenFeign", "MySQL", "Redis", "Docker Compose", "AWS EC2", "k6"],
    overview: "혼자 밥 먹기 아쉬운 학생은 공강이 겹치는 친구를 찾고, 줄 서기 싫은 학생은 학식을 미리 주문해 픽업합니다. 학식당 운영자는 메뉴·공지·영업 시간과 들어온 주문을 한곳에서 관리합니다.",
    features: [
      {
        audience: "학생 · 밥친구 매칭",
        items: [
          { label: "시간표 등록", text: "시간표 사진을 올리면 OCR(Tesseract)로 수업 시간을 읽어 요일별 공강 시간을 계산합니다. 시간표를 직접 등록할 수도 있습니다." },
          { label: "공강 매칭", text: "오늘 비는 시간을 골라 매칭을 신청하면, 공강이 겹치는 학생에게 함께 밥 먹자는 제안이 갑니다. 대기와 제안은 5분이 지나면 자동으로 만료됩니다." },
          { label: "수락과 알림", text: "제안을 수락하거나 거절할 수 있습니다. 매칭 상태는 화면에 실시간(SSE)으로 반영되고, 앱이 꺼져 있으면 푸시 알림(FCM)으로 알려 줍니다." },
          { label: "AI와 대화로 매칭", text: "AI 에이전트(Gemini)에게 말로 요청하면 매칭 신청과 수락을 대신 처리합니다. 대화 도중 매칭이 성사돼도 어느 제안인지 이어서 응답할 수 있습니다." },
          { label: "채팅", text: "익명으로 매칭된 상대와 1:1로 채팅합니다." },
        ],
      },
      {
        audience: "학생 · 학식 주문",
        items: [
          { label: "장바구니와 주문", text: "한 번에 한 식당의 메뉴만 담아 주문합니다. 주문에는 식당별로 매일 새로 시작하는 주문 번호(예: A-12)가 붙습니다." },
          { label: "카카오페이 결제", text: "카카오페이로 결제하고 취소합니다. 같은 주문의 승인 요청이 동시에 와도 한 번만 승인됩니다." },
          { label: "주문 상태 확인", text: "결제 완료 → 주문 수락 → 조리 중 → 픽업 대기 → 픽업 완료까지 단계가 바뀔 때마다 화면(WebSocket)과 푸시 알림으로 알려 줍니다." },
          { label: "“아무거나” 주문", text: "메뉴를 고르기 어려울 때, 식당이 정한 메뉴별 가중치에 따라 무작위로 골라 주문합니다. 식당 평균가보다 싼 메뉴가 나오면 보너스 포인트를 줍니다." },
          { label: "포인트", text: "픽업을 완료하면 결제 금액의 1%가 적립되고, 매칭이 성사되면 100포인트를 사용합니다." },
        ],
      },
      {
        audience: "학식당 운영자",
        items: [
          { label: "가게 관리", text: "메뉴 등록·수정·품절 처리, 공지 작성, 요일별 영업 시간을 관리합니다. 설정한 시간에 맞춰 가게가 자동으로 열리고 닫힙니다." },
          { label: "대화로 관리", text: "“돈가스 가격 5,500원으로 바꿔줘”처럼 말하면 AI가 요청을 해석하고, 서버가 검증한 뒤 메뉴와 공지에 반영합니다." },
          { label: "주문 처리", text: "새 주문을 실시간으로 받아 수락하거나 거절하고, 조리 상태를 바꿉니다." },
        ],
      },
      {
        audience: "공통",
        items: [
          { label: "소셜 로그인", text: "카카오·구글·네이버 계정으로 로그인하고, 이후 요청은 JWT로 인증합니다." },
        ],
      },
    ],
    sections: [
      {
        title: "점심시간에 주문이 몰려도 주문 번호가 겹치지 않게",
        intro: "픽업할 때 직원이 화면의 주문 번호(A-12)를 확인하므로, 알아보기 쉽게 가게별로 매일 1번부터 매깁니다. 주문이 몰리면 동시 요청이 같은 번호를 받을 수 있어 발급 방식을 정했습니다.",
        points: [
          { label: "MAX + 1 대신 번호 행", text: "저장된 최대 번호에 1을 더하면, 저장 전에 같은 값을 읽은 두 주문이 같은 번호를 받습니다. 이 경우를 테스트로 재현해 비교 기준으로 남겼습니다." },
          { label: "번호 행에 락", text: "가게·날짜별로 마지막 번호를 저장하는 행을 두고, 이 행에 쓰기 락을 건 뒤 1씩 올립니다. 다른 가게의 주문끼리는 서로 기다리지 않습니다." },
          { label: "그날 첫 주문", text: "아직 없는 행에 바로 락을 걸면 MySQL 갭 락 때문에 서로 기다릴 수 있어, 먼저 락 없이 확인하고 행은 별도 트랜잭션으로 만듭니다." },
          { label: "안전장치", text: "(가게, 날짜, 번호) 유니크 제약을 추가하고, 영업 중 배포돼도 오늘 주문의 최대 번호부터 이어서 발급합니다." },
          { label: "부하 테스트로 확인", text: "k6로 초당 20건씩 2분 동안 주문을 보냈습니다. 두 방식 모두 에러는 없었지만, MAX + 1 방식은 이미 나간 번호를 다시 발급했습니다." },
        ],
        metrics: {
          caption: "k6 · 초당 20건 · 2분", before: "MAX + 1", after: "번호 행 + 락",
          rows: [
            { label: "주문 번호 중복", before: "293건 (16%)", after: "0건" },
            { label: "에러율", before: "0%", after: "0%" },
          ],
        },
        links: [
          { label: "주문 번호 동시성 테스트", href: `${babpul}/blob/main/${payPath}/test/java/com/babpul/orderservice/order/sequence/DailyOrderNumberConcurrencyTest.java`, note: "그날 첫 주문 10건, 주문이 있는 날 20건을 동시에 보내도 번호가 겹치지 않는지 검증" },
        ],
      },
      {
        title: "점심시간에 주문이 몰리면 어디서 먼저 느려질까?",
        intro: "학식당 좌석 수와 식사 시간을 직접 세어 점심 주문량을 추산하고, 리틀의 법칙으로 예상 동시 사용자를 약 100명으로 잡았습니다. 실제 한계를 찾기 위해 150명에서 800명까지 올려 측정했습니다.",
        points: [
          { label: "측정 방법", text: "학생 2,000명과 지난 주문 15만 건을 넣은 DB에 k6로 매장 목록 → 메뉴 → 장바구니 → 주문 → 진행 중 주문 흐름을 재현했습니다. 로컬 Docker Compose 환경에서 측정했고, 카카오페이·FCM 같은 외부 호출은 막았습니다." },
          { label: "병목", text: "약 560명부터 주문 생성 p95가 500ms를 넘었고, MySQL CPU는 최대 약 700%(8코어 중 7코어)까지 올랐습니다. 실행 계획을 확인하니 장바구니 조회, 진행 중 주문 조회, 30초마다 도는 주문 스케줄러가 인덱스 없이 16만~18만 행을 모두 읽고 있었습니다." },
          { label: "인덱스 추가", text: "조회 조건에 맞춰 cart(user_id, status), orders(user_id, status), orders(status) 인덱스를 추가했습니다. 행이 몇십 개뿐인 매장·메뉴 테이블에는 추가하지 않았습니다." },
        ],
        metrics: {
          caption: "k6 · 동시 사용자 150 → 800명 (800명이 측정 상한)",before: "인덱스 전", after: "인덱스 후",
          rows: [
            { label: "주문 생성 p95", before: "3.98s", after: "85ms" },
            { label: "장바구니 담기 p95", before: "4.18s", after: "82ms" },
            { label: "진행 중 주문 p95", before: "3.77s", after: "25ms" },
            { label: "p95 500ms 이내 동시 사용자", before: "약 560명", after: "800명+" },
            { label: "최대 처리량", before: "136 req/s", after: "186 req/s" },
            { label: "MySQL CPU 최대", before: "약 700%", after: "73%" },
            { label: "에러율", before: "0%", after: "0%" },
          ],
        },
        links: [
          { label: "인덱스 추가 커밋", href: `${babpul}/commit/92a2a7348ae5aa76bdf4dc24203ce44c5cd24715`, note: "로컬 측정이라 절대값보다 전후 차이로 봐 주세요." },
          { label: "README 부하 테스트 결과", href: `${babpul}?tab=readme-ov-file#6-점심시간에-주문이-몰리면-어디서-먼저-느려질까` },
        ],
      },
      {
        title: "대화로 메뉴와 공지 관리하기",
        intro: "MVP 시연에서 식당 운영자가 메뉴 하나를 수정하려고 여러 화면을 오가는 모습을 봤습니다. 이를 계기로 메뉴와 공지를 대화로 관리하는 기능을 만들었습니다.",
        quote: "돈가스 가격을 5,500원으로 바꿔줘",
        points: [
          { label: "가격만 변경", text: "서버가 현재 메뉴를 읽고 요청받은 가격만 반영합니다. 메뉴 이름과 조리 시간은 기존 값을 유지합니다." },
          { label: "로그인한 가게만 변경", text: "로그인 정보로 확인한 가게와 대상 메뉴의 소속을 대조합니다. 소속이 다르면 변경을 거절합니다. 공지도 같은 방식으로 소속을 확인합니다." },
        ],
        links: [
          { label: "부분 수정 테스트", href: `${babpul}/blob/main/${aiPath}/test/java/com/babpul/storeaiservice/aiagent/PartialUpdateMergerTest.java#L35-L43`, note: "가격만 바꾼 뒤 이름과 조리 시간이 보존되는지 확인" },
          { label: "가게 소속 검증 코드", href: `${babpul}/blob/${ownerCommit}/${aiPath}/main/java/com/babpul/storeaiservice/aiagent/AgentService.java#L171-L182`, note: "로그인한 가게와 메뉴 소속이 일치하는지 확인" },
          { label: "소속 검증 변경 및 테스트", href: `${babpul}/commit/${ownerCommit}` },
        ],
      },
      {
        title: "같은 주문의 승인 요청이 동시에 도착하면?",
        intro: "두 요청이 동시에 결제 대기 상태를 읽으면 카카오페이 승인 API를 중복 호출할 수 있습니다. 결제 레코드에 비관적 쓰기 락을 얻은 뒤 상태를 확인하도록 순서를 정했습니다.",
        points: [
          { label: "첫 번째 요청", text: "쓰기 락을 먼저 얻고 결제와 주문 상태를 확인한 뒤, 카카오페이 승인을 한 번 호출합니다." },
          { label: "뒤따른 요청", text: "락을 얻은 뒤 이미 승인된 상태를 읽고, 승인 API를 다시 호출하지 않고 거절합니다." },
        ],
        links: [
          { label: "승인 로직과 동시성 테스트 변경", href: `${babpul}/commit/${payCommit}` },
          { label: "동시 승인 요청 테스트", href: `${babpul}/blob/${payCommit}/${payPath}/test/java/com/bappul/orderservice/payment/PaymentServiceConcurrencyTest.java#L91-L138`, note: "동시 요청 두 건 중 한 건 성공, 한 건 거절, 외부 승인 호출은 한 번인지 검증" },
        ],
      },
      {
        title: "결제 상태를 바꾸는 네 경로에 규칙 정하기",
        intro: "결제 상태는 카카오페이 콜백, 사용자 취소, 운영자 취소, 미수락 주문 자동 취소 네 곳에서 바뀝니다. 경로마다 따로 처리하면 주문 상태와 결제 상태가 어긋날 수 있어, 어느 경로가 어떤 상태를 바꿀 수 있는지 정했습니다.",
        points: [
          { label: "결제 화면에서 돌아오는 주소", text: "카카오페이가 사용자를 돌려보내는 요청에는 로그인 토큰이 실리지 않아 공개할 수밖에 없습니다. 그래서 결제 전 주문을 정리하는 데만 쓰고, 결제가 끝난 주문은 바꿀 수 없습니다." },
          { label: "환불은 권한이 확인된 경로에서만", text: "본인 취소, 운영자 취소, 미수락 자동 취소에서만 환불하고, 환불이 실패하면 취소도 되돌립니다." },
          { label: "취소와 수락이 동시에", text: "주문 행에 쓰기 락을 걸어 먼저 처리된 요청만 반영합니다. “환불됐는데 조리 중”인 주문이 생기지 않습니다." },
        ],
        links: [
          { label: "결제 콜백·환불 테스트", href: `${babpul}/blob/main/${payPath}/test/java/com/babpul/orderservice/payment/PaymentServiceFailureTest.java`, note: "결제 완료 주문에 콜백이 와도 상태가 그대로인지, 외부 API 실패·중복 환불에도 상태가 맞는지 검증" },
          { label: "주문 취소·환불 테스트", href: `${babpul}/blob/main/${payPath}/test/java/com/babpul/orderservice/order/OrderCancelRefundTest.java`, note: "취소와 수락을 동시에 보내도 항상 한쪽 결과로만 끝나는지 검증" },
        ],
      },
      {
        title: "다섯 서비스와 Eureka",
        intro: "PM·백엔드 리드로서 모놀리식 서버를 MSA로 전환하고, 다섯 업무 서비스와 Eureka를 Docker Compose로 묶어 AWS EC2에 배포했습니다.",
        architecture: {
          services: [
            { label: "회원", text: "user-service" }, { label: "가게", text: "store-service" }, { label: "주문", text: "order-service" },
            { label: "운영자 AI", text: "store-ai-service" }, { label: "매칭", text: "matching-service" },
          ],
          registry: { label: "Eureka", text: "서비스 등록·탐색" },
          connections: [
            { label: "주문 → 가게", text: "가게 정보 조회" },
            { label: "운영자 AI → 가게", text: "메뉴·공지 변경" },
            { label: "매칭 → 회원", text: "회원·포인트 조회" },
          ],
        },
        links: [{ label: "README 아키텍처", href: `${babpul}?tab=readme-ov-file#-아키텍처` }],
      },
    ],
  },
  {
    slug: "f1-betting", name: "F1 Betting", subtitle: "레이스 베팅 시뮬레이터",
    description: "출전 차량과 날씨를 보고 가상 머니를 건 뒤, 레이스를 실시간으로 지켜보는 웹 게임",
    role: "개인 프로젝트 · 백엔드 및 프론트엔드", period: "2025.11", context: "우아한테크코스 8기 프리코스 오픈미션",
    heroImage: { src: "f1-demo.gif", alt: "F1 Betting 시연: 로그인 후 출전 차량에 베팅하고 레이스가 진행되는 화면", width: 400, height: 225 },
    thumbnail: { src: "f1-betting-thumb.webp", alt: "", width: 640, height: 357 },
    demo: { label: "시연 원본", href: projectAsset("f1-demo.mp4") },
    repository: f1, readme: `${f1}/blob/main/README.md`,
    stack: ["Java 17", "Spring Boot", "WebSocket(STOMP)", "@Async", "MySQL"],
    overview: "가상 머니로 F1 레이스 결과에 베팅하는 웹 게임입니다. 한 경기는 5라운드이고, 라운드마다 출전 차량과 날씨가 바뀌어 매번 다른 배당률이 나옵니다.",
    features: [
      {
        audience: "레이스",
        items: [
          { label: "5라운드 경기", text: "라운드마다 차량 10대 중 3대가 무작위로 출전하고, 맑음·흐림·비·폭풍·바람·눈 6가지 날씨 중 하나가 적용됩니다." },
          { label: "차량 스탯과 날씨", text: "차량마다 속도·가속·코너링·내구성·운·고장률 스탯이 있습니다. 날씨 보정(맑음 1.2배 ~ 눈 0.7배)과 매 순간의 무작위 변동, 고장 확률이 더해져 승자가 정해집니다." },
          { label: "실시간 중계", text: "레이스 중에는 차량별 이동 거리가 WebSocket(STOMP)으로 계속 전달되고, 화면에서 순위가 바뀌는 모습을 볼 수 있습니다." },
        ],
      },
      {
        audience: "베팅과 정산",
        items: [
          { label: "배당률 공개", text: "차량 스탯과 날씨로 계산한 승리 확률에 반비례해 배당률을 정합니다. 배당률은 1.1배에서 10배 사이입니다." },
          { label: "15초 베팅", text: "라운드가 시작되면 15초 동안 출전 차량 하나에 베팅할 수 있습니다. 한 번에 보유 금액의 60%까지만 걸 수 있습니다." },
          { label: "자동 정산", text: "레이스가 끝나면 바로 정산합니다. 맞히면 건 금액에 배당률을 곱한 만큼 돌려받고, 결과는 잔액에 반영됩니다." },
        ],
      },
      {
        audience: "계정",
        items: [
          { label: "로그인과 랭킹", text: "회원가입 후 세션으로 로그인하고, 잔액 기준으로 사용자 순위를 볼 수 있습니다." },
        ],
      },
    ],
    sections: [
      { title: "한 경기의 흐름", intro: "한 경기는 5라운드입니다. 라운드마다 차량 10대 중 3대가 출전합니다. 사용자는 날씨와 배당률을 확인하고 15초 동안 가상 머니로 베팅한 뒤 차량의 순위 변화를 지켜봅니다." },
      {
        title: "20초 넘는 레이스를 어떻게 실시간으로 보여줄까?",
        intro: "베팅 대기 15초를 포함해 한 라운드는 20초 넘게 걸립니다. 레이스 종료까지 HTTP 요청을 열어두면 요청 스레드가 묶입니다. 라운드 진행을 @Async와 별도 스레드 풀에 맡겨 HTTP 요청에는 바로 응답하도록 했습니다.",
        flow: [
          { label: "즉시 응답", text: "브라우저가 라운드 시작을 요청하면 서버는 진행 완료를 기다리지 않고 응답합니다." },
          { label: "라운드 진행", text: "별도 스레드에서 출전 차량, 날씨와 배당률을 공개하고 15초 동안 베팅을 받습니다." },
          { label: "실시간 중계", text: "출전 차량·날씨·배당률, 주행 중 이동 거리, 우승 결과를 사용자별 WebSocket/STOMP 토픽으로 전달합니다." },
        ],
        links: [{ label: "라운드 진행 코드", href: `${f1Java}/service/RoundFlowManager.java#L36` }, { label: "별도 스레드 풀 설정", href: `${f1Java}/config/AsyncConfig.java#L14-L25` }],
      },
      {
        title: "배당률과 정산, 라운드 중복 방지",
        points: [
          { label: "같은 확률 계산기", text: "배당률 공개와 정산은 같은 승리 확률 계산기(WinProbabilityCalculator)를 사용합니다." },
          { label: "사용자별 락", text: "같은 사용자의 라운드가 겹치지 않도록 사용자 ID 기준으로 락을 걸었습니다. 이 락은 단일 JVM에서만 유효하며, 서버를 여러 대로 늘리면 인스턴스 간에는 동작하지 않습니다." },
        ],
        links: [{ label: "승리 확률 계산기", href: `${f1Java}/game/engine/WinProbabilityCalculator.java` }, { label: "사용자 ID 기준 락", href: `${f1Java}/service/RoundFlowManager.java#L36-L39` }],
      },
    ],
  },
  {
    slug: "itda", name: "잇다", subtitle: "Itda", subtitleLang: "en",
    description: "지도에서 동네 가게의 리뷰 미션을 찾고, 사장님의 승인을 받으면 바우처를 받는 서비스",
    role: "백엔드 전담 · 프론트엔드 협업", period: "2025.08", context: "서버 운영 종료",
    thumbnail: { src: "itda-thumb.webp", alt: "", width: 640, height: 357 },
    heroImage: { src: "itda-hero.webp", alt: "잇다 소개 이미지: 미션 목록과 지도 화면, 미션 참여부터 리뷰 등록, 사장님 승인, 바우처 발급까지의 흐름", width: 800, height: 450 },
    demo: { label: "기능 시연 (0:48)", href: "https://youtu.be/OWefESpjllQ?t=48" },
    repository: itda, readme: `${itda}/blob/master/README.md`,
    stack: ["Java 17", "Spring Boot", "Spring Security 세션 인증", "MySQL", "Gemini API"],
    overview: "동네 가게 사장님이 “방문하고 리뷰를 남기면 선착순으로 쿠폰을 드려요” 같은 미션을 열면, 지도에서 미션을 찾은 리뷰어가 가게를 찾아가 리뷰를 남기고 바우처를 받습니다. 쌓인 리뷰는 AI가 한 줄로 요약해 다른 가게 탐방으로 이어지게 합니다.",
    features: [
      {
        audience: "리뷰어",
        items: [
          { label: "지도에서 미션 찾기", text: "진행 중이면서 보상이 남은 미션만 지도에 표시합니다. 음식점·카페·기타 카테고리로 매장을 나눠 볼 수 있습니다." },
          { label: "미션 참여 리뷰", text: "가게를 방문한 뒤 사진·별점·내용으로 리뷰를 남깁니다. 한 미션에는 한 번만 참여할 수 있고, 승인 전까지는 리뷰를 수정할 수 있습니다." },
          { label: "바우처 받기와 사용", text: "사장님이 리뷰를 승인하면 7일 동안 쓸 수 있는 바우처가 발급됩니다. 사용 가능·사용 완료·만료 상태별로 바우처를 확인하고 가게에서 사용 처리합니다." },
        ],
      },
      {
        audience: "사장님",
        items: [
          { label: "매장 등록", text: "사업자 번호, 주소와 위치(위도·경도), 카테고리를 입력해 매장을 등록합니다." },
          { label: "미션 열기", text: "미션 설명, 보상 내용, 선착순 보상 수량, 진행 기간, 포스터 이미지를 정해 미션을 엽니다." },
          { label: "리뷰 검토", text: "들어온 리뷰를 승인하면 바우처가 자동으로 발급되고, 거절하면 차감했던 보상 수량이 되돌아갑니다." },
        ],
      },
      {
        audience: "공통",
        items: [
          { label: "AI 리뷰 한 줄 요약", text: "매장의 최신 리뷰 500개를 Gemini가 장점과 단점을 모두 담아 한 줄로 요약합니다. 리뷰에 없는 내용은 쓰지 않도록 조건을 걸었습니다." },
          { label: "역할별 권한", text: "리뷰어·사장님·관리자 역할에 따라 쓸 수 있는 기능을 나눴습니다. 관리자는 부적절한 리뷰와 바우처를 삭제할 수 있습니다." },
        ],
      },
    ],
    sections: [
      {
        title: "지도에 미션이 뜨고 바우처가 발급되기까지",
        flow: [
          { label: "미션 등록", text: "사장님이 참여 기간과 선착순 보상 수량을 정하면 진행 중인 미션이 지도에 표시됩니다." },
          { label: "방문 후 리뷰", text: "리뷰어가 방문 후 사진과 글을 올리면 승인 전에 보상 수량을 먼저 하나 차감합니다." },
          { label: "승인 또는 거절", text: "사장님이 승인하면 7일 동안 쓸 수 있는 바우처가 발급됩니다. 거절하면 차감한 보상 수량이 복구됩니다." },
        ],
      },
      {
        title: "보상이 하나 남았을 때 두 사람이 동시에 리뷰를 쓰면?",
        intro: "두 요청이 남은 수량 1을 동시에 읽으면 둘 다 보상을 예약할 수 있습니다. 리뷰를 작성할 때 미션에 비관적 쓰기 락을 걸고, 남은 수량을 확인한 뒤 차감했습니다.",
        points: [
          { label: "뒤따른 요청", text: "앞선 요청의 차감이 끝난 뒤 남은 수량을 읽습니다. 수량이 0이면 리뷰 참여를 거절합니다." },
          { label: "사용한 바우처 보호", text: "이미 사용한 바우처가 연결된 리뷰는 삭제할 수 없도록 했습니다." },
        ],
        links: [
          { label: "미션 쓰기 락", href: `${itdaJava}/mission/MissionRepository.java#L17-L19` },
          { label: "리뷰 작성 시 수량 차감", href: `${itdaJava}/review/ReviewService.java#L45-L54` },
          { label: "사용된 바우처의 리뷰 삭제 제한", href: `${itdaJava}/review/ReviewService.java#L134-L147` },
        ],
      },
      {
        title: "지도 마커에 매장 정보 연결하기",
        intro: "프론트엔드와 연동 QA를 하면서 지도 마커를 눌러도 매장 정보가 표시되지 않는 문제를 확인했습니다. 미션 API 응답에 매장 이름과 주소를 추가했습니다.",
        links: [{ label: "미션 응답 코드", href: `${itdaJava}/mission/MissionResponse.java#L30-L37` }],
      },
    ],
  },
];
