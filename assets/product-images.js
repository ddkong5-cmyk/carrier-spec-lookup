(function () {
  'use strict';

  function normalizeModel(value) {
    return String(value || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  }

  function escapeHtml(value) {
    return String(value || '').replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  function getForModel(model) {
    var mapping = window.CARRIER_MODEL_IMAGES || {};
    var seen = new Set();
    var photos = [];
    String(model || '').split('/').forEach(function (alias) {
      (mapping[normalizeModel(alias)] || []).forEach(function (photo) {
        if (!photo.src || seen.has(photo.src)) return;
        seen.add(photo.src);
        photos.push(photo);
      });
    });
    return photos;
  }

  function render(model) {
    var photos = getForModel(model);
    if (!photos.length) {
      return '<div class="product-visual-empty">제품 이미지 준비 중</div>';
    }
    var gallery = photos.map(function (photo) {
      var source = escapeHtml(photo.src);
      var caption = escapeHtml(photo.caption || '제품 사진');
      var page = escapeHtml(String(photo.page || ''));
      var representative = photo.representative !== false;
      var label = escapeHtml(photo.label || (representative ? '카탈로그 제품군 대표 이미지' : '카탈로그 제품 이미지'));
      var attribution = photo.sourceUrl ? '<a href="' + escapeHtml(photo.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(photo.sourceText || '이미지 출처') + '</a>' : (page ? '카탈로그 PDF ' + page + '쪽' : '2026년 하반기 종합 카탈로그');
      return '<figure class="product-photo">' +
        '<a class="product-photo-link" href="' + source + '" target="_blank" rel="noopener noreferrer" aria-label="' + caption + ' 원본 이미지 새 창에서 보기">' +
          '<img src="' + source + '" alt="' + escapeHtml(model) + ' — ' + caption + ' (' + label + ')" loading="lazy" decoding="async">' +
          '<span class="product-photo-error">이미지를 불러오지 못했습니다</span>' +
        '</a>' +
        '<figcaption>' + caption + '<br>' + label + '<br>' + attribution + '</figcaption>' +
      '</figure>';
    }).join('');
    return '<section class="product-visual" aria-label="제품 사진">' +
      '<p class="product-visual-title">제품 사진</p><div class="product-gallery">' + gallery + '</div>' +
      '<p class="product-visual-note">이미지 출처는 각 사진 설명을 참고해 주세요. 단종 모델의 대체 참고 이미지는 외관이 실제 모델과 다를 수 있습니다. 사진을 누르면 원본을 볼 수 있습니다.</p>' +
    '</section>';
  }

  window.CarrierImages = { normalizeModel: normalizeModel, getForModel: getForModel, render: render };

  document.addEventListener('error', function (event) {
    var image = event.target;
    if (image && image.tagName === 'IMG' && image.closest('.product-photo')) {
      image.closest('.product-photo-link').setAttribute('data-failed', 'true');
    }
  }, true);
}());
