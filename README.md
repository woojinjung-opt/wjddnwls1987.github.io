# Woojin Jung — Academic Homepage

## Site structure

The site is served from a GitHub Pages project directory. Use relative links and include the trailing slash on directory URLs.

| Page | File | Contents |
| --- | --- | --- |
| [Home](./) | `index.html` | Introduction, contact information, CV download and current projects |
| [Research](research/) | `research/index.html` | Current and completed research, links to related work |
| [Publications](publications/) | `publications/index.html` | Manuscripts under review, accepted papers and published articles |
| [Presentations](presentations/) | `presentations/index.html` | Talk and poster archive with PDF downloads |
| [CV](cv/) | `cv/index.html` | Education, experience, awards, conferences and research tools |
| [Beyond Research](beyond/) | `beyond/index.html` | Short fiction and live performances in Korean and English |

The primary navigation is in each HTML file. Keep the links in sync and use `aria-current="page"` on the active page. Shared styles are in `style.css`. The mobile menu uses `navigation.js`. The homepage uses `legacy.js` to send old fragment links to the corresponding pages. Retain those fragment IDs when editing a section.

## Conference presentations · 2026-12-12

[Talks & posters](presentations/) lists three talks and three posters in reverse chronological order. Each entry links to the corresponding conference program. The author order follows the presentation itself.

To add a presentation, put the public PDF in `presentations/files/` and a small preview in `presentations/previews/`. Add the article in `presentations/index.html`, update the filter counts and year range, then link to its ID from the CV and any related projects. Keep the editable decks and speaker notes out of the repository.

Use relative URLs so the site works at the GitHub Pages project path. To preview the website locally, run `python3 -m http.server 8000` at the repository root, then open `http://localhost:8000/presentations/`. The links to PDFs work even when JavaScript is disabled.

## Content updates · 2026-12-13

- The U–7Mo grain growth and Zener pinning paper is marked **Accepted** in both Research and Publications.
  *Nuclear Materials and Energy* · [DOI 10.1016/j.nme.2026.102277](https://doi.org/10.1016/j.nme.2026.102277)
- Ongoing research on He trapping in γ″-Ni3Nb and γ-Ni/γ″ interfaces is included.
- **DFT (Quantum ESPRESSO)** is included in the research summary and skills.
- The original education, awards, conference records, contact details and photo are retained.
- U–Zr constituent redistribution, *Annals of Nuclear Energy* · [DOI 10.1016/j.anucene.2025.111679](https://doi.org/10.1016/j.anucene.2025.111679)

## 미리보기와 배포

저장소 최상위 폴더에서 `python3 -m http.server 8000`을 실행한 다음 `http://localhost:8000/`을 엽니다. 별도의 빌드 과정은 없습니다. 변경한 파일을 디렉터리 구조 그대로 유지해 `main`에 반영하면 GitHub Pages에서 배포합니다.

## 이력서 수정

편집용 원본을 수정한 뒤 공개용 PDF를 저장소 최상위의 `resume.pdf`로 내보냅니다. 홈과 CV 페이지에서 PDF 링크의 버전 값을 함께 갱신합니다.
