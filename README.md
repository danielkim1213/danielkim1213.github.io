# danielkim1213.github.io

Personal portfolio site (React + Vite). Live site: [https://danielkim1213.github.io/](https://danielkim1213.github.io/)

## 개발

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # dist/ 에 결과물 (git에는 안 올라감)
npm run preview   # dist/ 를 로컬에서 확인
```

## 배포 (GitHub Pages + GitHub Actions)

`main`에 푸시하면 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)이 GitHub에서 빌드하고 배포합니다. 빌드 결과물을 커밋할 필요는 없습니다.

- 처음 한 번: 저장소 **Settings → Pages → Build and deployment → Source: GitHub Actions**
- 진행 상황: 저장소 **Actions** 탭 (보통 1~2분)
- 다시 배포만 하고 싶을 때: Actions 탭 → *Deploy to GitHub Pages* → **Run workflow**

## 내용 수정하기

| 목적 | 파일 |
|------|------|
| 이름, 소개 문구, 스킬 | `src/data/profile.js` |
| GitHub, LinkedIn, 이메일, 전화 | `src/data/contacts.js` |
| 프로젝트 (대표 / Earlier work) | `src/data/projects.js` |
| 학력, 경력, 자격증 | `src/data/experience.js` |
| 이력서 PDF | `public/resume_yewan.pdf` (파일 이름을 바꾸면 `profile.js`의 `resumeFile`도 같이) |
| 프로젝트 데모 영상 | `public/videos/` 에 mp4를 넣고 `projects.js`에 `video: 'videos/파일.mp4'` (또는 `youtubeId`) |

## 대표 프로젝트 예시 (`src/data/projects.js`의 `featuredProjects`)

```js
{
  id: 'my-new-project',
  title: '프로젝트 제목',
  period: 'Jan 2027 – present',
  tagline: '한 줄 요약.',
  highlights: ['무엇을 어떻게 만들었는지 한 문장씩.'],
  stack: ['TypeScript', 'React'],
  links: [{ label: 'GitHub', href: 'https://github.com/...' }],
  video: 'videos/my-new-project.mp4',
},
```

영상이 없으면 카드가 글만으로 나옵니다. `hidden: true`를 넣으면 사이트에 표시되지 않습니다.
