---
title: "[TIL] CS BE" # 포스팅 제목
date: 2026-12-04 # 작성 일자
category: TIL # 카테고리 
tags: [CS, BE, SYSTEM, INFRA] # 태그 
summary: "프로젝트 중 협업을 위한 백엔드 및 시스템 CS 관련 학습 TIL" # 요약
cover: ./cs.png # 썸네일 이미지
---

## pm2
>Node.js 애플리케이션을 중심으로 프로그램의 실행, 종료, 재시작, 모니터링 등을 관리하는 
**프로세스 관리 도구(Process Manager)**

### 관련 용어
- 프로그램 : 실행할 수 있도록 작성된 코드 또는 파일 (sever.js)
- 프로세스 : 프로그램이 실행되어 메모리에 올라간 상태
- 데몬(Daemon) : 백그라운드에서 지속적으로 실행되는 프로세스 (PM2 데몬, Nginx)

### 주요 기능
- SSH 연결 종료 후에도 **서버 백그라운드 실행**
- 프로세스 비정상 종료 시 자동 재시작
- 실행 로그 및 에러 로그 관리

### 주요 명령어
```bash
pm2 list // 프로세스 목록 확인 

pm2 start server.js // 프로세스 실행

pm2 stop api-server // 프로세스 중지

pm2 restart api-server // 프로세스 재시작

pm2 logs // 로그 확인

pm2 monit // 모니터링 확인
```
---

## nginx
>사용자의 요청을 받아 HTML, CSS, JS 등의 정적 파일을 제공하거나 **내부 서버로 요청을 전달하는 웹 서버**

### 기본 원리
![nginx 기본원리](./images/nginx.png)

- Vue · React 프로젝트를 빌드해서 생성한 `dist` 디렉터리를 생성 후 nginx를 통해 제공

### 기본 설정 예시
```bash
server {
    listen 80;     // 요청을 수신할 포트

    server_name example.com; // 서비스 도메인

    root /var/www/frontend/dist; // 빌드 결과물 위치

    index index.html; 

    location / {    // URL별 요청 처리
        try_files $uri $uri/ /index.html;  // SPA 새로고침 시 404 오류 방지
    }

    location /api/ {
        proxy_pass http://localhost:8080; // 내부 서버로 요청 전달
    }
}
```

### 주요 명령어
```bash
nginx -v // 버전 확인

sudo nginx -t // 설정 파일 검증

systemctl status nginx // 실행 상태 확인

sudo systemctl restart nginx // 서버 재시작
```

---

## Jenkins
>소스 코드의 **빌드, 테스트, 배포 과정을 자동화**하는 오픈소스 자동화 서버

### 기본 원리
>개발 코드 수정 - `Git push` - Jenkins 자동 실행 - 최신 소스 코드 가져오기 - `npm ci` -
>자동 테스트 - 테스트 성공 시 - npm run build - 빌드 결과물 배포 - Nginx 서비스 제공

### 주요 용어
- Job : Jenkins에서 실행하는 작업 단위
- Pipeline : 빌드, 테스트, 배포 등의 전체 작업 흐름
- Webhook : Git push 등의 이벤트를 Jenkins에 전달
- Trigger : 작업을 실행시키는 조건
- CI(Continuous Integration) : 코드 변경 시 자동으로 빌드 및 테스트를 수행하여 오류를 검증
- CD(Continuous Delivery) : 언제든 배포할 수 있는 상태까지 자동화하고 최종 운영 배포는 승인 후 진행
- CD(Continuous Deployment) : 검증을 통과한 코드를 운영 환경까지 자동 배포

--- 

## AWS
>아마존에서 서버, 저장소, 데이터베이스, 네트워크 등의 인프라를 인터넷을 통해 제공하는 클라우드 컴퓨팅 서비스

## 주요 서비스 및 용어
- EC2 : 가상 서버 제공 (Instance : 실제 생성한 가상 서버)
- S3 : 파일 저장소 
- CloudWatch : 시스템 모니터링


---