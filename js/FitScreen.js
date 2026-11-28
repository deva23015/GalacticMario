//scales the fixed 1280px game to fit the browser window, keeping its aspect ratio
(function() {
  var wrapper = document.getElementsByClassName('main-wrapper')[0];
  var BASE_WIDTH = 1282; //1280 + 1px borders
  var isTouch = 'ontouchstart' in window; //touch controls use fixed 1280 coordinates, so leave them alone

  function fit() {
    if (!wrapper || isTouch) return;
    wrapper.style.transform = 'none';
    wrapper.style.marginBottom = '0';
    wrapper.style.marginLeft = '0';

    var h = wrapper.offsetHeight || 1;
    var scale = Math.min(window.innerWidth / BASE_WIDTH, window.innerHeight / h, 1.5);
    if (scale <= 0) scale = 1;

    wrapper.style.transform = 'scale(' + scale + ')';
    //centre the scaled box (auto margins can't do it when the window is narrower than the game)
    wrapper.style.marginLeft = Math.max(0, (window.innerWidth - BASE_WIDTH * scale) / 2) + 'px';
    //transform doesn't change layout size, so pull the page height in to match
    wrapper.style.marginBottom = (h * scale - h) + 'px';
  }

  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);

  //screens swap between menu / editor / game with different heights, so re-fit when children change
  if (wrapper && window.MutationObserver) {
    var observer = new MutationObserver(function() {
      observer.disconnect();
      fit();
      observe();
    });
    var observe = function() {
      observer.observe(wrapper, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
    };
    observe();
  }
  fit();
})();
