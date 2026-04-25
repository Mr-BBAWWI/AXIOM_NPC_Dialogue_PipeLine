# Axiom AI NPC Pipeline Site

플레이어 자연어 입력이 AI를 거쳐 NPC 감정 데이터 변화와 3D 이벤트 트리거로 이어지는 과정을 설명하는 GitHub Pages용 정적 사이트입니다.

## 포함 파일

```text
index.html
README.md
.nojekyll
assets/
  axiom-pipeline-infographic.svg
  axiom-pipeline-infographic.png
  favicon.svg
src/
  styles.css
  script.js
references/
  pipeline_compact.html
  pipeline_diagram.html
```

## GitHub Pages 업로드 방법

1. 이 폴더 안의 파일을 GitHub 저장소 루트에 그대로 업로드합니다.
2. GitHub 저장소에서 **Settings → Pages**로 이동합니다.
3. **Build and deployment**에서 `Deploy from a branch`를 선택합니다.
4. Branch는 `main`, 폴더는 `/root`를 선택합니다.
5. 저장 후 표시되는 Pages URL로 접속합니다.

빌드 도구, Node.js, 외부 CDN이 필요 없습니다. `index.html`이 루트에 있으면 바로 작동합니다.

## 원본 다이어그램

`references/` 폴더에는 작업 기준이 된 원본 HTML 다이어그램 두 개가 들어 있습니다.

- `pipeline_compact.html`
- `pipeline_diagram.html`

## 수정 팁

- 메인 문구는 `index.html`에서 수정합니다.
- 색상, 카드, 반응형 레이아웃은 `src/styles.css`에서 수정합니다.
- 탭 전환과 스크롤 애니메이션은 `src/script.js`에서 수정합니다.
- 인포그래픽은 `assets/axiom-pipeline-infographic.svg`를 수정한 뒤 PNG로 다시 내보내면 됩니다.
