# danielkim1213.github.io

Personal portfolio site (React + Vite). Live site: [https://danielkim1213.github.io/](https://danielkim1213.github.io/)

## 개발

```bash
npm install
npm run dev
```

## 배포 (GitHub Pages)

이 저장소는 **빌드 결과물을 `docs/` 폴더에 출력**합니다. GitHub 저장소 설정에서 **Pages → Build and deployment → Branch: `main` / Folder: `/docs`** 로 지정하면 됩니다.

```bash
npm run build
```

그다음 변경된 `docs/` 내용을 커밋·푸시합니다.

## 내용 수정하기

| 목적 | 파일 |
|------|------|
| 소개 문구, 스킬, 학교 정보 | `src/data/profile.js` |
| GitHub, LinkedIn, 이메일, 전화 | `src/data/contacts.js` |
| 프로젝트(유튜브 등) 추가 | `src/data/projects.js` — 배열에 객체를 하나 더 넣으면 카드가 생깁니다 |
| 이력서 PDF | `public/resume.pdf` 로 넣고 (`profile.js`의 `resumeFileName`과 이름 맞추기) |

## 프로젝트 추가 예시 (`src/data/projects.js`)

```js
{
  id: 'my-new-project',
  title: '프로젝트 제목',
  description: '한두 문장 설명.',
  youtubeId: '유튜브_ID',
  links: [{ label: 'Demo', href: 'https://...' }],
},
```

유튜브가 없으면 나중에 `ProjectsSection`을 영상 없는 카드도 지원하도록 확장하면 됩니다.
