import type { Experience } from './types'

export const profile = {
  name: '곽효재',
  birthday: '1997.08.06',
  position: 'Front-end Developer',
  email: 'zxcv9675@naver.com',
  github: 'https://github.com/REVE97',
  blog: 'https://velog.io/@zxcv9675/posts',
  skills: [
    'Vue',
    'React',
    'JavaScript',
    'TypeScript',
    'Java',
    'Linux',
    'Pinia',
    'Zustand',
    'REST API',
    'Vite',
    'Playwright',
    'Git',
  ],
}

export const experience: Experience[] = [
  {
    id: 'knowledgepoint',
    name: 'KnowledgePoint',
    url: 'https://knowledgepoint.co.kr',
    team: 'Solution Development Team',
    period: '2026.01 — Present',
    projects: [
      {
        id: 'ota',
        period: '2026.01 — 10',
        title: 'OTA · SUMS / VSOC',
        url: 'https://www.tata-daewoo.com/xenLink/xenLink_1',
        summary: '타타대우 상용 차량 이벤트 데이터 관리 플랫폼 프론트엔드 개발',
        details: [
          '타타대우모빌리티 XENLINK 연동 차량 관리 플랫폼 VSOC 파트 프론트엔드 개발 담당',
          'Vue 기반 실시간 차량 이벤트 데이터 조회 및 시각화 UI 구현',
          'REST API 연동 및 Pinia를 활용한 차량 이벤트 데이터 상태 관리 구현',
        ],
        skills: ['Vue', 'JavaScript', 'Pinia', 'REST API'],
      },
      {
        id: 'system-management',
        period: '2026.01 - Present',
        title: 'WebRTC 기반 실시간 화상회의 서비스 운영 및 유지보수',
        summary: 'WebRTC · WebSocket 기반 상용 화상회의 서비스의 기능 개선, 유지보수 및 시스템 운영 모니터링',
        details: [
          '천재교과서 · 해법에듀의 WebRTC · WebSocket 기반 실시간 교육 화상회의 서비스 기능 오류 분석, UI/UX 개선 및 유지보수 수행',
          '상용 교육 화상회의 서비스의 운영 상태 정기 점검 및 일일 · 월간 운영 리포트 작성',
          'SSH 기반 AWS EC2 원격 접속을 통해 Linux 서버 운영 및 유지보수 + AWS CloudWatch 모니터링 지표를 활용한 시스템 상태 분석과 장애 징후 점검',
        ],
        links: [
          { label: '밀크티아이', url: 'https://i.milkt.co.kr/' },
          { label: 'cocopen', url: 'https://cocopen.net' },
          { label: 'cocosem', url: 'https://sem.cococall.net/' },
        ],
        skills: ['Vue', 'JavaScript', 'TypeScript', 'WebRTC', 'WebSocket', 'Linux', 'SSH', 'AWS EC2']
      },
      {
        id: 'migration',
        period: '2026.04 — 06',
        title: '교육 화상 서비스 마이그레이션',
        summary: 'Vue 버전 업그레이드 및 Webpack · Babel → Vite 전환',
        details: [
          '천재교과서 · 해법에듀 상용 교육 화상 서비스 솔루션의 프론트엔드 마이그레이션 담당',
          '상용 화상회의 서비스의 개발 서버 및 TB 서버 · 운영 서버 빌드 시간 개선',
        ],
        outcome: { value: '약 94%', label: '빌드 시간 단축' },
        skills: ['Vue', 'Vite', 'Webpack', 'Babel'],
      },
      {
        id: 'testing',
        period: '2026.06 — 11',
        title: '서비스 기능 테스트 자동화',
        url: 'https://reve-log.vercel.app/engineering/lib-playwright',
        summary: '상용 화상회의 서비스의 Playwright 기반 E2E 테스트 구축',
        details: [
          '로그인, 화상회의 생성 · 참가, 채팅, API 호출 정상 여부 등 주요 사용자 시나리오 자동 검증',
          '시스템 체크 반복 업무 시간 감소 및 오류 로그 생성 · 시각화 산출물 제공',
          'E2E 테스트를 Linux 서버에서 cron 스케줄링 작업 실행및 Slack 연동 결과 알림 시스템 구축'
        ],
        skills: ['Linux', 'Cron', 'Playwright', 'E2E', 'Slack', '자동화'],
      },
      {
        id: 'service-info',
        period: '2026.07 — Present',
        title: '사내 서비스 정보 관리 웹페이지',
        summary: 'Vue 기반 서비스 운영 정보 및 시스템 체크 통합 관리',
        details: [
          '천재교과서 · 해법에듀, 날리지톡 서비스별 운영 정보와 시스템 체크 항목을 통합 관리하는 사내 웹페이지 개발',
          '서비스별 서버 정보 조회 기능, 서비스 모니터링 체크 메뉴얼 정보 조회 기능 제공',
          'Vue + TypeScript 기반 Feature Based Design 패턴으로 최적화된 프론트엔드 프로젝트 구조 구축',
        ],
        skills: ['Vue', 'TypeScript', 'JSON'],
      }
    ],
  },
]

export const education = [
  {
    id: 'seokyeong',
    school: '서경대학교',
    major: '컴퓨터공학과',
    degree: '학사',
    period: '2021.03 — 2026.02',
    status: '졸업',
  },
  {
    id: 'kb-its-your-life',
    school: "KB IT's Your Life",
    major: '금융 IT 풀스택 개발자 과정',
    degree: '부트캠프',
    period: '2025.03 — 2025.08',
    status: '수료',
  },
]

export const certifications = [
  {
    id: 'lpic-1',
    name: 'LPIC-1',
    issuer: 'Linux Professional Institute',
    date: '2026.01',
  },
]
