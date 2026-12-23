# 캐리어 2026 표준규격 조회

정적 HTML 기반의 모델 검색·규격 조회 페이지입니다. 서버나 데이터베이스 없이 GitHub Pages로 제공할 수 있습니다.

## 데이터 수정 및 재배포

`index.html`에서 `const SPECS = [...]` 데이터 또는 화면 내용을 수정한 뒤 GitHub 저장소의 `main` 브랜치에 반영하면 Pages가 다시 배포됩니다. 변경 사항이 반영되기까지 잠시 기다린 다음 사이트를 새로고침하세요.

## 주의

저장소와 웹페이지가 공개되어 있으므로 `index.html`에 포함된 전체 데이터는 누구나 열람·복사할 수 있습니다. 일부 규격에는 원본 카탈로그와 보조 자료 대조 또는 추정에 관한 주석이 포함되어 있으니, 고객에게 공개해도 되는 내용인지 운영 전 확인하세요.

## 최초 공개 설정

1. 저장소의 **Settings → Pages**로 이동합니다.
2. **Build and deployment**의 Source를 **Deploy from a branch**로 선택합니다.
3. Branch를 **main**, 폴더를 **/(root)**로 선택하고 **Save**를 누릅니다.
4. 배포가 완료되면 주소는 `https://ddkong5-cmyk.github.io/carrier-spec-lookup/`입니다.

저장소 링크: https://github.com/ddkong5-cmyk/carrier-spec-lookup

## 제품 사진

제공된 2026년 하반기 캐리어 종합 카탈로그에서 추출한 40개 사진 파일을 기존 98개 모델 항목에 연결했습니다. 공용 사진은 제품군 대표 이미지로 표시됩니다. 원본 스펙 값은 변경하지 않았습니다. 사진과 모델 연결은 `assets/model-images.js`에서 관리하며 `assets/product-images/`에 사진 파일을 저장합니다.
