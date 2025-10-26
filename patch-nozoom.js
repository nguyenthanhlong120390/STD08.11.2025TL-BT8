
// patch-nozoom.js (v9.2)
(function(){
  function stripZoom(){
    var nodes = document.querySelectorAll('#story-slide .zoomStart, #story-slide .zoomIn, #story-slide-3 .zoomStart, #story-slide-3 .zoomIn');
    nodes.forEach(function(el){
      el.classList.remove('zoomStart');
      el.classList.remove('zoomIn');
      el.style.animation = 'none';
      el.style.transform = 'none';
      el.style.filter = 'none';
    });
  }
  function hook(){
    stripZoom();
    // Re-run after navigation clicks (openStory, toSlide3, toSlide4/5 just in case)
    ['openStory','toSlide3','toSlide4','toSlide5'].forEach(function(id){
      var b = document.getElementById(id);
      if (b){
        b.addEventListener('click', function(){ setTimeout(stripZoom, 50); });
      }
    });
    // Observe DOM mutations in slides 2&3
    var slides = [document.getElementById('story-slide'), document.getElementById('story-slide-3')].filter(Boolean);
    slides.forEach(function(s){
      try{
        var mo = new MutationObserver(function(){ stripZoom(); });
        mo.observe(s, {subtree:true, attributes:true, attributeFilter:['class','style']});
      }catch(e){}
    });
    // Also on visibility changes (e.g. after back)
    document.addEventListener('visibilitychange', stripZoom);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hook);
  else hook();
})();
