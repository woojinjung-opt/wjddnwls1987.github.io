# Woojin Jung — Academic Homepage

## Conference presentations · 2026-12-12

[Talks & posters](presentations/) lists three talks and three posters in reverse chronological order. Each entry links to the corresponding conference program. The author order follows the presentation itself.

To add a presentation, put the public PDF in `presentations/files/` and a small preview in `presentations/previews/`. Add the article in `presentations/index.html`, update the filter counts and year range, then link to its ID from the homepage. Keep the editable decks and speaker notes out of the repository.

Use relative URLs so the site works at the GitHub Pages project path. To preview the website locally, run `python3 -m http.server 8000` at the repository root, then open `http://localhost:8000/presentations/`. The links to PDFs work even when JavaScript is disabled.

## Homepage release notes · 2026-09-27

This package is a complete static website update based on the uploaded repository.
It does not require Node.js, npm, a build step, or a database.

## Files

- `index.html` — updated homepage
- `style.css` — existing design with research-status badges and responsive refinements
- `images/profile.jpg` — original profile photograph, unchanged
- `resume.pdf` — updated CV used by the **Download CV** button
- `resume.docx` — editable source of the updated CV

## Content updates · 2026-12-13

- The U–7Mo grain growth and Zener pinning paper is marked **Accepted** in both Research and Publications.
  *Nuclear Materials and Energy* · [DOI 10.1016/j.nme.2026.102277](https://doi.org/10.1016/j.nme.2026.102277)
- Ongoing research on He trapping in γ″-Ni3Nb and γ-Ni/γ″ interfaces is included.
- **DFT (Quantum ESPRESSO)** is included in the research summary and skills.
- The original education, awards, conference records, contact details and photo are retained.
- U–Zr constituent redistribution, *Annals of Nuclear Energy* · [DOI 10.1016/j.anucene.2025.111679](https://doi.org/10.1016/j.anucene.2025.111679)

## 기존 홈페이지에 반영

1. 이 폴더의 `index.html`, `style.css`, `resume.pdf`를 기존 저장소의 같은 경로에 교체합니다.
2. 전체 사이트를 새로 올릴 때는 `images` 폴더도 포함합니다. `index.html`이 있는 위치를 기존과 동일하게 유지하세요.
3. `resume.docx`는 편집용 파일입니다. 공개 저장소에는 올리지 않아도 됩니다.
4. 기존 배포 설정은 그대로 사용합니다. 이 패키지 자체가 GitHub 저장소나 운영 사이트를 수정하지는 않습니다.
5. 홈페이지의 **Download CV** 버튼은 같은 폴더의 `resume.pdf`를 가리킵니다.

루트에 파일을 올려야 하는 저장소에서는 `woojin_homepage_updated` 폴더 자체를 한 단계 더 넣지 말고,
그 안의 사이트 파일을 기존 파일 위치에 올리세요.

## 미리보기

압축을 해제한 뒤 `index.html`을 브라우저로 열면 됩니다.
로컬 HTTP 서버로 확인하려면 이 폴더에서 다음을 실행하세요.

```bash
python -m http.server 8000
```

그 다음 브라우저에서 `http://localhost:8000`을 엽니다.
Google Fonts를 불러오지 못하는 환경에서는 기본 시스템 글꼴로 표시됩니다.

## 이력서 수정

`resume.docx`를 편집한 뒤 PDF로 내보내고 이름을 `resume.pdf`로 저장하면 됩니다.
PDF는 `index.html`과 같은 폴더에 두세요.

## 패키지 정리

기존 ZIP의 빈 `image` 파일과 과거 starter ZIP은 실행에 필요하지 않아 이 업데이트 패키지에 포함하지 않았습니다.
실제 사이트 사진과 모든 기존 이력 항목은 유지했습니다.
