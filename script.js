// 目前樣板不用 JS 才能瀏覽；僅放可選的地圖 iframe lazy-load 與回頂
document.querySelectorAll('[data-iframe]').forEach(box=>{
  const url = box.getAttribute('data-iframe');
  const obs = new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(e.isIntersecting){
        box.innerHTML = `<iframe src="${url}" width="100%" height="100%" style="border:0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
        obs.disconnect();
      }
    });
  }, {threshold:.2});
  obs.observe(box);
});
