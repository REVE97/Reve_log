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
    period: '2026.01 – Present',
    projects: [
      {
        id: 'ota',
        period: '2026.01 – 10',
        title: 'OTA · SUMS / VSOC 차량 이벤트 관리 플랫폼',
        url: 'https://www.tata-daewoo.com/xenLink/xenLink_1',
        summary: '타타대우모빌리티 XENLINK 연동 차량 관리 플랫폼의 VSOC 프론트엔드 개발',
        details: [
          'Vue 기반 차량 이벤트 데이터 조회 및 시각화 화면 구현',
          'REST API를 연동해 차량 이벤트 데이터를 조회하고 화면에 표시',
          'Pinia를 활용한 차량 이벤트 데이터 상태 관리 구현',
        ],
        skills: ['Vue 3', 'JavaScript', 'Pinia', 'REST API'],
      },
      {
        id: 'system-management',
        period: '2026.01 – Present',
        title: '실시간 교육 화상회의 서비스 기능 개선 및 운영',
        summary: '천재교과서 · 해법에듀 · 날리지톡의 WebRTC · WebSocket 기반 상용 서비스 유지보수',
        details: [
          '교육 화상회의 서비스의 장애 대응과 UI/UX 개선 수행',
          '서비스 운영 상태를 정기 점검하고 일일 · 월간 운영 리포트 작성',
          'SSH로 AWS EC2의 Linux 서버에 접속해 운영 및 유지보수 수행',
          'AWS CloudWatch 지표를 활용해 시스템 상태와 장애 징후 점검'
        ],
        links: [
          { label: '밀크티아이', url: 'https://i.milkt.co.kr/' },
          { label: 'cocopen', url: 'https://cocopen.net' },
          { label: 'cocosem', url: 'https://sem.cococall.net/' },
        ],
        skills: ['Vue 3', 'JavaScript', 'TypeScript', 'WebRTC', 'WebSocket', 'Linux', 'SSH', 'AWS EC2']
      },
      {
        id: 'migration',
        period: '2026.04 – 06',
        title: '교육 화상 서비스 Vue 버전 업그레이드 및 Vite 전환',
        summary: '천재교과서 · 해법에듀 상용 교육 화상 서비스의 프론트엔드 마이그레이션',
        details: [
          'Vue 버전을 업그레이드하고 Webpack · Babel 기반 빌드 환경을 Vite로 전환',
          '개발 · TB · 운영 환경의 빌드 소요 시간 개선',
        ],
        outcome: { value: '약 94%', label: '빌드 시간 단축' },
        skills: ['Vue 3', 'Vite', 'Webpack', 'Babel'],
      },
      {
        id: 'testing',
        period: '2026.06 – 11',
        title: 'Playwright 기반 E2E 테스트 및 정기 점검 자동화',
        url: 'https://reve-log.vercel.app/engineering/lib-playwright',
        summary: '상용 화상회의 서비스의 주요 사용자 시나리오 검증과 결과 알림 자동화',
        details: [
          'Playwright로 로그인, 화상회의 생성 · 참가, 채팅 및 API 호출 정상 여부를 검증하는 E2E 테스트 구현',
          'Linux 서버에서 cron으로 테스트를 정기 실행하고 Slack으로 실행 결과를 전달하는 알림 시스템 구축',
          '오류 로그와 시각화 결과물을 제공해 테스트 결과 확인 지원',
          '반복적인 시스템 체크를 자동화해 수동 점검에 소요되는 시간 감소',
        ],
        skills: ['JavaScript', 'Linux', 'Cron', 'Playwright', 'E2E', 'Slack', '자동화'],
      },
      {
        id: 'service-info',
        period: '2026.07 – Present',
        title: '사내 서비스 운영 정보 통합 관리 페이지',
        summary: '천재교과서 · 해법에듀 · 날리지톡의 운영 정보와 시스템 점검 항목을 관리하는 사내 웹페이지 개발',
        details: [
          '서비스별 서버 정보와 모니터링 점검 매뉴얼을 한곳에서 조회하는 화면 구현',
          'React · TypeScript 기반으로 운영 정보 및 시스템 체크 항목 조회 기능 개발',
          '기능 단위로 프론트엔드 코드를 구성하는 FSD 프로젝트 구조 적용',
        ],
        skills: ['React 19', 'React Router 7', 'TypeScript', 'JSON', 'Vite'],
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
    period: '2021.03 – 2026.02',
    status: '졸업',
  },
  {
    id: 'kb-its-your-life',
    school: "KB IT's Your Life",
    major: '금융 IT 풀스택 개발자 과정',
    degree: '부트캠프',
    period: '2025.03 – 2025.08',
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
