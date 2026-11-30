(function () {
  'use strict';

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  var Lenis = window.Lenis;
  var lenis = null;
  var particlePortrait = null;
  var tick = null;
  var contentContext = null;

  function initScroll() {
    if (!gsap || !ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    if (reducedMotion) return;

    if (!reducedMotion && Lenis) {
      lenis = new Lenis({ autoRaf: false, smoothWheel: true, lerp: 0.095, anchors: true });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.lagSmoothing(0);
      document.documentElement.classList.add('has-lenis');
    }
    tick = function (time) {
      if (lenis) lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);

  }

  function initScrollChoreography() {
    if (reducedMotion || !gsap || !ScrollTrigger) return;
    if (contentContext) contentContext.revert();
    contentContext = gsap.context(function () {
      var hero = document.querySelector('.hero');
      if (hero) gsap.to('.hero-copy', { y: -30, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.8 } });
      document.querySelectorAll('.section-heading').forEach(function (heading) {
        gsap.fromTo(heading, { y: 16 }, { y: -8, ease: 'none', scrollTrigger: { trigger: heading.closest('section'), start: 'top bottom', end: 'top 20%', scrub: .65 } });
      });
      document.querySelectorAll('.compact-project, .extra-project, .content-row, .skill-group, .cert-item, .education-card').forEach(function (item) {
        if (item.closest('[hidden]')) return;
        gsap.fromTo(item, { y: 18 }, { y: -8, ease: 'none', scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: .8 } });
      });
      document.querySelectorAll('.compact-project-visual, .smartreco-visual, .agentcare-visual, .phishing-visual, .qazterion-visual, .project-detail-gallery img').forEach(function (visual) {
        gsap.fromTo(visual, { yPercent: 3 }, { yPercent: -3, ease: 'none', scrollTrigger: { trigger: visual, start: 'top bottom', end: 'bottom top', scrub: 1 } });
      });
    }, document);
  }

  function createWorkflowScene(createMoteScene) {
    var canvas = document.getElementById('workflow-canvas');
    if (!canvas || !createMoteScene) return;

    try {
      Promise.resolve(createMoteScene(canvas, { reducedMotion: reducedMotion })).then(function (scene) {
        particlePortrait = scene;
        canvas.classList.add('is-ready');
      }).catch(function (error) {
        canvas.hidden = true;
        console.error('Particle portrait could not be initialized.', error);
      });
    } catch (error) {
      if (particlePortrait) particlePortrait.dispose();
      particlePortrait = null;
      canvas.hidden = true;
      console.error('Particle portrait could not be initialized.', error);
    }
  }

  function loadParticleScene() {
    var canvas = document.getElementById('workflow-canvas');
    if (!canvas) return;
    import('./mote-workflow.js').then(function (scene) {
      createWorkflowScene(scene.createMoteScene);
    }).catch(function (error) {
      canvas.hidden = true;
      console.error('Particle portrait module failed to load.', error);
    });
  }

  function initInteractions() {
    if (!gsap || reducedMotion) return;

    var pressedControls = new Map();
    document.addEventListener('pointerdown', function (event) {
      var control = event.target.closest('.button, .detail-toggle, .system-node, .compact-project');
      if (!control) return;
      pressedControls.set(event.pointerId, control);
      gsap.to(control, { scaleX: 0.988, scaleY: 1.012, duration: 0.1, ease: 'power2.out', overwrite: true });
    }, true);
    ['pointerup', 'pointercancel'].forEach(function (name) {
      document.addEventListener(name, function (event) {
        var control = pressedControls.get(event.pointerId);
        if (!control) return;
        pressedControls.delete(event.pointerId);
        gsap.to(control, { scaleX: 1, scaleY: 1, duration: 0.19, ease: 'power3.out', overwrite: true });
      }, true);
    });

    document.querySelectorAll('.hero-actions .button-primary[href^="#"]').forEach(function (cta) {
      cta.addEventListener('click', function (event) {
        var target = document.querySelector(cta.getAttribute('href'));
        if (!target || !lenis) return;
        event.preventDefault();
        var timeline = gsap.timeline({ onComplete: function () { lenis.scrollTo(target, { duration: 1.05, easing: function (t) { return 1 - Math.pow(1 - t, 3); } }); } });
        timeline.to(cta, { y: 2, scaleX: 0.99, duration: 0.09, ease: 'power2.in' }).to(cta, { y: 0, scaleX: 1, duration: 0.16, ease: 'power3.out' });
      });
    });

    document.querySelectorAll('.project-list, .project-grid').forEach(function (group) {
      group.addEventListener('pointerover', function (event) { focusProject(group, event.target.closest('.compact-project, .project')); });
      group.addEventListener('pointerleave', function () { clearProjectFocus(group); });
      group.addEventListener('focusin', function (event) { focusProject(group, event.target.closest('.compact-project, .project')); });
      group.addEventListener('focusout', function (event) {
        if (!group.contains(event.relatedTarget)) clearProjectFocus(group);
      });
    });

    var copyStatus = document.getElementById('copy-status');
    if (copyStatus && 'MutationObserver' in window) {
      new MutationObserver(function () {
        if (!copyStatus.textContent || copyStatus.textContent.indexOf('copied') < 0) return;
        var copied = document.querySelector('.contact-copy.is-copied');
        if (copied) gsap.fromTo(copied, { scale: 0.985 }, { scale: 1, duration: 0.24, ease: 'back.out(1.8)', clearProps: 'scale' });
      }).observe(copyStatus, { childList: true, characterData: true, subtree: true });
    }
  }

  function focusProject(group, active) {
    if (!gsap || !active) return;
    group.classList.add('project-focus-mode');
    group.querySelectorAll('.compact-project, .project').forEach(function (item) {
      item.classList.toggle('is-focus-active', item === active);
      item.classList.toggle('is-focus-dim', item !== active);
    });
  }

  function clearProjectFocus(group) {
    group.classList.remove('project-focus-mode');
    group.querySelectorAll('.is-focus-active, .is-focus-dim').forEach(function (item) {
      item.classList.remove('is-focus-active', 'is-focus-dim');
    });
  }

  function init() {
    if (gsap && ScrollTrigger) {
      document.documentElement.classList.add('motion-ready');
      initScroll();
      initScrollChoreography();
    }
    loadParticleScene();
    initInteractions();
    if (gsap && ScrollTrigger) {
      window.addEventListener('portfolio:rendered', function () {
        initScrollChoreography();
        ScrollTrigger.refresh();
      });
      window.addEventListener('portfolio:content-expanded', function () { initScrollChoreography(); ScrollTrigger.refresh(); });
      window.addEventListener('portfolio:detail-opened', function () { ScrollTrigger.refresh(); });
      window.addEventListener('portfolio:detail-closed', function () { ScrollTrigger.refresh(); });
      window.addEventListener('load', function () { ScrollTrigger.refresh(); }, { once: true });
    }
    window.addEventListener('pagehide', function () {
      if (lenis) lenis.destroy();
      if (tick) gsap.ticker.remove(tick);
      if (particlePortrait) particlePortrait.dispose();
    }, { once: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
