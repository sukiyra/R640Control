'use strict';
(() => {
  document.documentElement.classList.remove('no-js');
  const $ = (q, root = document) => root.querySelector(q);
  const menu = $('.menu');
  const nav = $('#nav-items');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.addEventListener('click', e => {
    const open = !nav.classList.contains('is-open');
    setMenu(open);
    if (open && e.detail === 0) $('a',nav).focus();
  });
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      menu.focus();
    }
  });
  $('.nav').addEventListener('focusout', e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false);
  });
  const motion = $('#motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduced.matches;
  function setMotion(on) {
    playing = on;
    $('.visual').classList.toggle('spinning', on);
    $('use', motion).setAttribute('href', on ? '#i-pause' : '#i-play');
    $('span', motion).textContent = on ? '暂停动画' : '播放动画';
  }
  motion.hidden = false;
  setMotion(playing);
  motion.addEventListener('click', () => setMotion(!playing));
  if (reduced.addEventListener) reduced.addEventListener('change', e => setMotion(!e.matches));
  else reduced.addListener(e => setMotion(!e.matches));

  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  function selectTab(active) {
    tabs.forEach(tab => {
      const selected = tab === active;
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute('aria-selected', String(selected));
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !selected;
    });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      const next = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const newTab = tabs[(next + tabs.length) % tabs.length];
      selectTab(newTab);
      newTab.focus({preventScroll:true});
    });
  });

  const zoom = $('#zoom');
  const zoomImage = $('img', zoom);
  document.querySelectorAll('.screen').forEach(button => {
    button.addEventListener('click', () => {
      const source = $('img', button);
      if (typeof zoom.showModal !== 'function') {
        location.href = source.src;
        return;
      }
      zoomImage.src = source.src;
      zoomImage.alt = source.alt;
      const panel = button.closest('[role="tabpanel"]');
      const name = document.getElementById(panel.getAttribute('aria-labelledby')).textContent;
      zoom.showModal();
      const body = $('.zoom-body', zoom);
      body.scrollTop = 0;
      body.scrollLeft = 0;
      $('.zoom-bar span', zoom).textContent = name + (body.scrollWidth > body.clientWidth ? '　·　左右滑动查看' : '　·　模拟数据');
    });
  });
  $('button', zoom).addEventListener('click', () => zoom.close());
  zoom.addEventListener('click', e => {
    if (e.target === zoom) zoom.close();
  });

  const copy = $('#copy');
  const sha = $('#sha');
  let reset;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const label = $('span',copy);
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(sha.textContent.trim());
      label.textContent = '已复制';
      $('use',copy).setAttribute('href','#i-check');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(sha);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = '已选中，请手动复制';
    }
    reset = setTimeout(() => {
      label.textContent = '复制校验值';
      $('use',copy).setAttribute('href','#i-copy');
    }, 3000);
  });
})();
