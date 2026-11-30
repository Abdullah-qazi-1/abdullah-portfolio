(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  var toggle = document.getElementById('nav-toggle');
  var links = document.getElementById('nav-links');

  if (toggle && links) {
    function setMenuOpen(open) {
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      var label = toggle.querySelector('.menu-toggle-label');
      if (label) label.textContent = open ? 'Close' : 'Menu';
    }

    toggle.addEventListener('click', function () {
      setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    links.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenuOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    window.matchMedia('(min-width: 681px)').addEventListener('change', function (event) {
      if (event.matches) setMenuOpen(false);
    });
  }

  var systemSteps = {
    data: 'I prepare data and shape it into signals a model can use.',
    models: 'I train, evaluate, and tune machine learning models.',
    apis: 'I connect models to services through APIs and backend integrations.',
    deploy: 'I package and deploy systems, then support them with monitoring and tests.'
  };
  var systemCaption = document.getElementById('system-caption');
  var systemButtons = Array.prototype.slice.call(document.querySelectorAll('[data-system-step]'));

  systemButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var selectedStep = button.getAttribute('data-system-step');
      systemButtons.forEach(function (item) {
        var selected = item === button;
        item.classList.toggle('is-selected', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      var captions = window.__portfolioWorkflowCaptions || systemSteps;
      if (systemCaption && captions[selectedStep]) systemCaption.textContent = captions[selectedStep];
    });
  });

  var copyStatus = document.getElementById('copy-status');
  var copyButtons = [
    { id: 'copy-email-btn', value: 'abdullahizaq321@gmail.com', label: 'Email address' },
    { id: 'copy-phone-btn', value: '+92 332 5785998', label: 'Phone number' }
  ];

  function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(value);
    return new Promise(function (resolve, reject) {
      var field = document.createElement('textarea');
      field.value = value;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      try {
        if (document.execCommand('copy')) resolve();
        else reject(new Error('Copy command was not available'));
      } catch (error) {
        reject(error);
      } finally {
        document.body.removeChild(field);
      }
    });
  }

  copyButtons.forEach(function (item) {
    var button = document.getElementById(item.id);
    if (!button) return;
    button.addEventListener('click', function () {
      var valueNode = button.querySelector('#email-text, #phone-text');
      var value = button.dataset.copy || (valueNode && valueNode.textContent.trim()) || '';
      if (!value) return;
      copyText(value).then(function () {
        button.classList.add('is-copied');
        if (copyStatus) copyStatus.textContent = item.label + ' copied';
        window.setTimeout(function () {
          button.classList.remove('is-copied');
          if (copyStatus) copyStatus.textContent = '';
        }, 2200);
      }).catch(function () {
        if (copyStatus) copyStatus.textContent = 'Copy was unavailable. Select the text to copy it.';
      });
    });
  });

  function escapeMarkup(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]; });
  }
  function validLink(value) { return /^(https:\/\/|mailto:|#|resume\.pdf$|blob:)/i.test(value || '') ? value : ''; }
  var currentStoryTarget = null;
  var storyScrollHandler = null;
  var storyScrollFrame = 0;
  function renderPortfolioSnapshot(snapshot, source, selectedProfileId) {
    if (!snapshot || !snapshot.collections || !snapshot.singletons) return;
    window.__portfolioSnapshot = snapshot;
    var data = snapshot.collections; var profile = snapshot.singletons.profile || {}; var home = snapshot.singletons.homepage || {}; var resume = snapshot.singletons.resume || {};
    var profiles = data.profiles || [];
    var requestedSlug = '';
    if (!selectedProfileId && window.location && window.location.search) requestedSlug = new URLSearchParams(window.location.search).get('profile') || '';
    var selected = profiles.find(function (item) { return item.id === selectedProfileId; }) || profiles.find(function (item) { return item.slug === requestedSlug || item.id === requestedSlug; }) || profiles.find(function (item) { return item.id === home.activeProfileId; }) || profiles[0];
    if (selected) {
      var title = document.querySelector('.hero-location'); if (title) title.textContent = (selected.title || profile.title || 'Data Science student') + ' based in ' + (profile.location || 'Islamabad, Pakistan');
      var description = document.querySelector('.hero-description'); if (description) description.textContent = selected.intro || home.description || profile.intro || '';
      var profileBar = document.getElementById('portfolio-profiles');
      if (profileBar) {
        var profileChoices = profiles.slice().sort(function (a,b) { return (a.order || 0) - (b.order || 0); });
        var directProfileLink = requestedSlug && (selected.slug === requestedSlug || selected.id === requestedSlug);
        if (directProfileLink) profileChoices = [selected];
        profileBar.innerHTML = directProfileLink
          ? '<span class="profile-choice is-active" aria-current="page">' + escapeMarkup(selected.name) + '</span>'
          : profileChoices.map(function (item) { return '<button type="button" class="profile-choice' + (item.id === selected.id ? ' is-active' : '') + '" data-profile-choice="' + escapeMarkup(item.id) + '" aria-pressed="' + String(item.id === selected.id) + '">' + escapeMarkup(item.name) + '</button>'; }).join('');
      }
    }
    var heroHeadline = selected && selected.headline || home.heading || 'Making Sense of Complexity.';
    var h1 = document.querySelector('.hero-copy h1'); if (h1) { var words = String(heroHeadline).trim().split(/\s+/); h1.innerHTML = words.length > 1 ? escapeMarkup(words.slice(0, -1).join(' ')) + ' <span>' + escapeMarkup(words[words.length - 1]) + '</span>' : escapeMarkup(words.join(' ')); }
    var heroDescription = document.querySelector('.hero-description'); if (heroDescription && !selected) heroDescription.textContent = home.description || profile.intro || '';
    var heroFocus = document.getElementById('hero-focus'); if (heroFocus && selected && selected.focus) heroFocus.textContent = selected.focus;
    var primary = document.querySelector('.hero-actions .button-primary'); if (primary) { primary.innerHTML = escapeMarkup(home.ctaPrimaryLabel || 'Explore My Work') + ' <span aria-hidden="true">↗</span>'; primary.href = validLink(home.ctaPrimaryUrl) || '#work'; }
    var secondary = document.querySelector('.hero-actions .button-secondary'); if (secondary) { secondary.innerHTML = escapeMarkup(home.ctaSecondaryLabel || 'View résumé') + ' <span aria-hidden="true">↗</span>'; secondary.href = validLink(resume.url) || 'resume.pdf'; secondary.target = '_blank'; secondary.rel = 'noopener noreferrer'; secondary.removeAttribute('download'); }
    var aboutLead = document.querySelector('#about .about-lead'); if (aboutLead) aboutLead.textContent = profile.intro || '';
    var aboutBody = document.querySelector('#about .about-content > p:not(.about-lead)'); if (aboutBody) aboutBody.textContent = profile.biography || '';
    var sectionText = home.sectionText || {};
    Object.keys(sectionText).forEach(function (key) { var id = key.replace(/[A-Z]/g, function (letter) { return '-' + letter.toLowerCase(); }); var node = document.getElementById(id); if (node) node.textContent = sectionText[key]; });
    if (home.heroFocus) { var focus = document.getElementById('hero-focus'); if (focus) focus.textContent = selected && selected.focus || home.heroFocus; }
    if (home.heroProof) { var proof = document.getElementById('hero-proof'); if (proof) proof.innerHTML = String(home.heroProof).split(',').map(function (value) { return value.trim(); }).filter(Boolean).map(function (value) { return '<span>' + escapeMarkup(value) + '</span>'; }).join(''); }
    if (home.workflow) { var workflow = home.workflow; var workflowTitle = document.getElementById('system-title'); var workflowKicker = document.querySelector('.system-kicker'); var workflowFootnote = document.querySelector('.system-panel-foot span:first-child'); if (workflowTitle && workflow.title) workflowTitle.textContent = workflow.title; if (workflowKicker && workflow.kicker) workflowKicker.textContent = workflow.kicker; if (workflowFootnote && workflow.footnote) workflowFootnote.textContent = workflow.footnote; var stepNames = ['data', 'models', 'apis', 'deploy']; var captionsByStep = {}; stepNames.forEach(function (key, index) { var button = document.querySelector('[data-system-step="' + key + '"]'); var label = button && button.querySelector('span:last-child'); if (label && workflow.stages && workflow.stages[index]) label.textContent = workflow.stages[index]; captionsByStep[key] = (workflow.captions || [])[index] || ''; }); window.__portfolioWorkflowCaptions = captionsByStep; var selectedStep = document.querySelector('[data-system-step].is-selected'); var selectedKey = selectedStep && selectedStep.dataset.systemStep; var caption = document.getElementById('system-caption'); if (caption && selectedKey && captionsByStep[selectedKey]) caption.textContent = captionsByStep[selectedKey]; }
    var notes = document.querySelectorAll('.about-notes > div span:last-child'); var noteLabels = document.querySelectorAll('.about-notes > div .note-label'); var educationRecord = (data.education || [])[0]; if (educationRecord && notes[0]) notes[0].textContent = educationRecord.degree + ' at ' + educationRecord.university; if (notes[1]) notes[1].textContent = profile.location || ''; if (educationRecord && notes[2]) notes[2].textContent = educationRecord.coursework || ''; if (noteLabels[0] && profile.studyLabel) noteLabels[0].textContent = profile.studyLabel; if (noteLabels[1] && profile.locationLabel) noteLabels[1].textContent = profile.locationLabel; if (noteLabels[2] && profile.courseworkLabel) noteLabels[2].textContent = profile.courseworkLabel;
    document.querySelectorAll('.contact-location').forEach(function (node) { node.textContent = profile.location || ''; });
    var email = document.getElementById('email-text'); var phone = document.getElementById('phone-text'); if (email) email.textContent = profile.email || ''; if (phone) phone.textContent = profile.phone || '';
    var copyEmail = document.getElementById('copy-email-btn'); var copyPhone = document.getElementById('copy-phone-btn'); if (copyEmail) copyEmail.dataset.copy = profile.email || ''; if (copyPhone) copyPhone.dataset.copy = profile.phone || '';
    var emailLink = document.getElementById('contact-email-link');
    if (emailLink && profile.email) {
      var composeParams = new URLSearchParams({ view: 'cm', fs: '1', to: profile.email, su: 'Hello Abdullah', body: 'Hi Abdullah,\n\nI\'d like to get in touch about:\n\n\nBest,\n[Your name]' });
      emailLink.href = 'https://mail.google.com/mail/?' + composeParams.toString();
    }
    document.querySelectorAll('.social-links').forEach(function (root) { var links = (data.socialLinks || []).concat((data.siteLinks || []).filter(function (item) { return item.placement === 'footer'; })).filter(function (item) { return item.visible !== false && validLink(item.url); }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); }); root.innerHTML = links.map(function (item) { var external = /^https:/i.test(item.url); var opensDocument = item.url === resume.url || /\.pdf(?:$|[?#])/i.test(item.url) || /^blob:/i.test(item.url); var newTab = external || opensDocument; return '<a href="' + escapeMarkup(validLink(item.url)) + '"' + (newTab ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + escapeMarkup(item.label) + (newTab ? ' <span aria-hidden="true">↗</span>' : '') + '</a>'; }).join(''); });
    var contact = document.getElementById('contact'); var copyright = snapshot.singletons.footer && snapshot.singletons.footer.copyright; var copyNode = document.querySelector('.copyright'); if (copyNode && copyright) copyNode.textContent = copyright;
    var sectionById = Object.fromEntries(['work','about','skills','certifications','education','experience','achievements'].map(function (id) { return [id, document.getElementById(id)]; }));
    Object.keys(sectionById).forEach(function (id) { var node = sectionById[id]; if (node) node.hidden = (home.visibility || {})[id] === false; }); if (contact) contact.hidden = (home.visibility || {}).contact === false;
    var navRoot = document.getElementById('nav-links'); if (navRoot && data.siteLinks) navRoot.innerHTML = data.siteLinks.filter(function (item) { return item.placement === 'navigation' && item.visible !== false && validLink(item.url) && item.id !== 'nav-experience' && item.url !== '#experience' && String(item.label || '').toLowerCase() !== 'experience'; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).map(function (item) { return '<a href="' + escapeMarkup(validLink(item.url)) + '"' + (item.url === '#contact' ? ' class="nav-contact"' : '') + '>' + escapeMarkup(item.label) + (item.url === '#contact' ? ' <span aria-hidden="true">↗</span>' : '') + '</a>'; }).join('');

    var projects = (data.projects || []).filter(function (item) { return source !== 'published' || item.status !== 'draft'; });
    var assignments = (data.profileProjects || []).filter(function (item) { return selected && item.profileId === selected.id && item.visible !== false; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    var ordered = assignments.map(function (assignment) { var project = projects.find(function (item) { return item.id === assignment.projectId; }); return project ? Object.assign({}, project, { _presentation: assignment.presentation, _profileOrder: assignment.order }) : null; }).filter(Boolean);
    var featureLimit = Number(selected && selected.featuredProjectCount || home.featuredProjectCount || 3); var featured = ordered.filter(function (item) { return item._presentation === 'featured'; }).slice(0, featureLimit); var extras = ordered.filter(function (item) { return featured.indexOf(item) < 0; });
    var mount = document.getElementById('project-list');
    document.querySelectorAll('#work article.project, #work .project-grid').forEach(function (node) { node.remove(); });
    function detailsMarkup(project) {
      var images = [];
      if (project.cover && project.cover.url) images.push(project.cover);
      (project.screenshots || []).forEach(function (shot) { if (shot && shot.url) images.push(shot); });
      var image = images.length ? '<div class="project-detail-gallery">' + images.map(function (asset, index) { return '<img class="project-detail-image" src="' + escapeMarkup(asset.url) + '" alt="' + escapeMarkup(project.title + (index ? ' screenshot ' + index : ' project image')) + '" loading="lazy">'; }).join('') + '</div>' : '';
      var storyText = project.details || project.description || '';
      var story = storyText.split(/\n{2,}/).map(function (paragraph) { return paragraph.trim(); }).filter(Boolean).map(function (paragraph) { return '<p>' + escapeMarkup(paragraph).replace(/\n/g, '<br>') + '</p>'; }).join('');
      var sections = [['Problem', project.problem], ['Solution', project.solution], ['My implementation', project.implementation]].filter(function (item) { return item[1]; }).map(function (item) { return '<section class="detail-block"><h4>' + item[0] + '</h4><p>' + escapeMarkup(item[1]).replace(/\n/g, '<br>') + '</p></section>'; }).join('');
      var features = (project.features || []).filter(Boolean); var featureList = features.length ? '<section class="detail-block detail-features"><h4>Technical contributions</h4><ul>' + features.map(function (item) { return '<li>' + escapeMarkup(item) + '</li>'; }).join('') + '</ul></section>' : '';
      var links = [[project.github, 'GitHub repository'], [project.demo, 'Live demo']].filter(function (item) { return validLink(item[0]); }).map(function (item) { return '<a class="button button-secondary" href="' + escapeMarkup(validLink(item[0])) + '" target="_blank" rel="noopener noreferrer">' + item[1] + ' <span aria-hidden="true">↗</span></a>'; }).join('');
      var technologyList = (project.technologies || []).length ? '<div class="detail-technologies"><h4>Technologies</h4><p class="tech-stack" aria-label="Technologies">' + project.technologies.map(function (tech) { return '<span>' + escapeMarkup(tech) + '</span>'; }).join('') + '</p></div>' : '';
      return '<div class="project-detail-inner' + (images.length ? ' has-media' : '') + '">' + image + '<div class="project-detail-content"><section class="detail-story"><p class="detail-section-kicker">Project notes</p><div class="detail-prose">' + story + '</div></section>' + (sections || featureList ? '<div class="detail-structure">' + sections + featureList + '</div>' : '') + '<div class="project-detail-bottom">' + technologyList + '<div class="project-detail-links" aria-label="Project links">' + links + '</div></div></div></div>';
    }
    function projectVisual(project) {
      if (project.cover && project.cover.url) return '<img src="' + escapeMarkup(project.cover.url) + '" alt="" loading="lazy">';
      var visuals = {
        smartreco: '<div class="mini-flow reco-mini" role="img" aria-label="Learner activity moves through interest scoring, course retrieval, and a catalog grounding check"><span>Learner activity</span><i></i><span>Interest score</span><i></i><span>Course retrieval</span><i></i><span>Catalog check</span></div>',
        agentcare: '<div class="agent-mini" role="img" aria-label="Patient request coordinated by six specialized agents with human approval"><span class="agent-mini-center">Request</span><span class="agent-mini-node n1">A</span><span class="agent-mini-node n2">A</span><span class="agent-mini-node n3">A</span><span class="agent-mini-node n4">A</span><span class="agent-mini-node n5">A</span><span class="agent-mini-node n6">A</span><small>Human approval</small></div>',
        phishing: '<div class="mini-flow pipeline-mini" role="img" aria-label="MongoDB data ingestion, validation, model training, and API deployment"><span>MongoDB</span><i></i><span>Validate</span><i></i><span>Train</span><i></i><span>Deploy</span></div>',
        qazterion: '<div class="qaz-mini" role="img" aria-label="Coding agent workflow from planning and editing through tests, repair, and commit"><span>Plan</span><i></i><span>Edit</span><i></i><span>Test</span><i></i><span>Repair</span><i></i><span>Commit</span></div>'
      };
      return visuals[project.id] || '<span class="project-monogram" aria-hidden="true">' + escapeMarkup(project.title.slice(0, 1)) + '</span>';
    }
    function projectCard(project, index) { var id = escapeMarkup(project.id); var cover = projectVisual(project); return '<article class="compact-project compact-project-' + escapeMarkup(project.id) + '" id="' + id + '" data-project="' + id + '"><div class="compact-project-visual">' + cover + '</div><div class="compact-project-copy"><div class="project-heading-line"><p class="eyebrow">' + escapeMarkup(project.category || '') + '</p>' + (project.award ? '<span class="award-pill">' + escapeMarkup(project.award) + '</span>' : '') + '</div><h3>' + escapeMarkup(project.title) + '</h3><p class="project-deck">' + escapeMarkup(project.description || '') + '</p><div class="compact-project-foot"><span>' + escapeMarkup((project.technologies || []).slice(0, 4).join(', ')) + '</span><button type="button" class="detail-toggle" data-detail-toggle="' + id + '" aria-expanded="false" aria-controls="project-detail-' + id + '">Read project <span aria-hidden="true">↗</span></button></div></div><div class="project-detail" id="project-detail-' + id + '" hidden>' + detailsMarkup(project) + '<button class="detail-close" type="button" data-detail-close="' + id + '">Close project details</button></div></article>'; }
    if (mount) mount.innerHTML = '<div class="featured-projects">' + featured.map(projectCard).join('') + '</div>' + (extras.length ? '<div class="extra-projects" id="extra-projects" hidden><h3 class="extra-heading">More projects</h3>' + extras.map(function (item) { var id = escapeMarkup(item.id); return '<article class="extra-project" id="' + id + '" data-extra="' + id + '"><div><h4>' + escapeMarkup(item.title) + '</h4><p>' + escapeMarkup((item.description || '').split(/(?<=[.!?])\s+/).slice(0, 2).join(' ')) + '</p></div><button type="button" class="detail-toggle" data-detail-toggle="' + id + '" aria-expanded="false" aria-controls="project-detail-' + id + '">Read about this project <span aria-hidden="true">↗</span></button><div class="project-detail" id="project-detail-' + id + '" hidden>' + detailsMarkup(item) + '<button class="detail-close" type="button" data-detail-close="' + id + '">Close project details</button></div></article>'; }).join('') + '</div>' : '');
    if (mount) mount.insertAdjacentHTML('beforeend', '<div class="project-detail-stage" id="project-detail-stage" aria-live="polite"></div>');
    var allButton = document.getElementById('explore-projects'); if (allButton) { allButton.hidden = !extras.length; allButton.setAttribute('aria-expanded', 'false'); allButton.textContent = 'Explore all projects'; }
    var skillMount = document.getElementById('skills-content');
    if (skillMount) {
      var allSkills = data.skills || [];
      var skillAssignments = (data.profileSkills || []).filter(function (item) { return selected && item.profileId === selected.id && item.visible !== false; }).sort(function (a,b) { return (a.order || 0) - (b.order || 0); });
      var visibleSkills = selected && data.profileSkills ? skillAssignments.map(function (assignment) { return allSkills.find(function (skill) { return skill.id === assignment.skillId; }); }).filter(Boolean) : allSkills;
      var grouped = {}; visibleSkills.forEach(function (item) { (grouped[item.category || 'Other'] = grouped[item.category || 'Other'] || []).push(item.name); });
      skillMount.innerHTML = Object.keys(grouped).map(function (category) { return '<section class="skill-group"><h3>' + escapeMarkup(category) + '</h3><ul>' + grouped[category].map(function (name) { return '<li>' + escapeMarkup(name) + '</li>'; }).join('') + '</ul></section>'; }).join('');
    }
    var certMount = document.querySelector('.cert-list'); if (certMount) { window.__portfolioCerts = data.certifications || []; certMount.innerHTML = (data.certifications || []).map(function (item, idx) { var asset = item.credentialAsset; var hasPreview = Boolean(asset && asset.url); var credLink = validLink(item.credentialUrl) ? '<a class="project-link" href="' + escapeMarkup(validLink(item.credentialUrl)) + '" target="_blank" rel="noopener noreferrer">View credential <span aria-hidden="true">↗</span></a>' : ''; var previewBtn = hasPreview ? '<button type="button" class="cert-preview-btn" data-cert-preview="' + idx + '">Preview certificate</button>' : ''; var actions = (previewBtn || credLink) ? '<div class="cert-actions">' + previewBtn + credLink + '</div>' : ''; return '<article class="cert-item"><div><h3>' + escapeMarkup(item.title) + '</h3><p class="cert-meta">' + escapeMarkup([item.issuer, item.date].filter(Boolean).join(', ')) + '</p>' + (item.description ? '<p class="cert-desc">' + escapeMarkup(item.description) + '</p>' : '') + actions + '</div></article>'; }).join(''); }
    var edu = document.querySelector('.education-layout'); if (edu) { var education = data.education || []; edu.querySelectorAll('.education-card').forEach(function (item, i) { if (i) item.remove(); }); var template = edu.querySelector('.education-card'); if (template) { if (!education.length) template.remove(); education.forEach(function (item, index) { var card = index ? template.cloneNode(true) : template; card.querySelector('.education-degree').textContent = item.degree || ''; card.querySelector('.education-card h3').textContent = item.university || ''; card.querySelector('.education-date strong').textContent = item.graduationYear || ''; var p = card.querySelector('.education-card div > p:last-child'); if (p) p.textContent = item.location || profile.location || ''; if (index) edu.appendChild(card); }); } if (edu.closest('.education-section')) edu.closest('.education-section').hidden = !education.length; }
    [['experience-content', data.experience || [], 'role', 'organization', 'responsibilities'], ['achievements-content', data.achievements || [], 'title', 'issuer', 'description']].forEach(function (config) { var root = document.getElementById(config[0]); if (!root) return; root.innerHTML = config[1].map(function (item) { return '<article class="content-row"><div><h3>' + escapeMarkup(item[config[2]] || '') + '</h3><p>' + escapeMarkup(item[config[3]] || '') + (item.date ? ', ' + escapeMarkup(item.date) : '') + '</p></div><p>' + escapeMarkup(item[config[4]] || '').replace(/\n/g, '<br>') + '</p></article>'; }).join(''); var section = root.closest('section'); if (section && !config[1].length) section.hidden = true; });
    var oldCustom = document.querySelectorAll('[data-custom-section]'); oldCustom.forEach(function (node) { node.remove(); });
    (data.customSections || []).filter(function (item) { return item.visible !== false; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); }).forEach(function (item) { var section = document.createElement('section'); section.className = 'content-section'; section.id = 'custom-' + String(item.id).replace(/[^a-z0-9_-]/gi, '-'); section.dataset.customSection = item.id; section.innerHTML = '<div class="shell content-section-inner"><div class="section-heading"><div><p class="eyebrow">' + escapeMarkup(item.eyebrow || '') + '</p><h2>' + escapeMarkup(item.title || '') + '</h2></div></div>' + (item.image && item.image.url ? '<img class="custom-section-image" src="' + escapeMarkup(item.image.url) + '" alt="' + escapeMarkup(item.image.alt || item.title || '') + '" loading="lazy">' : '') + '<div class="custom-section-body">' + escapeMarkup(item.body || '').replace(/\n/g, '<br>') + '</div>' + (validLink(item.linkUrl) && item.linkLabel ? '<a class="project-link" href="' + escapeMarkup(item.linkUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeMarkup(item.linkLabel) + '</a>' : '') + '</div>';  if (contact && contact.parentNode) contact.parentNode.insertBefore(section, contact); });
    if (home.sectionOrder && home.sectionOrder.length) { var main = document.getElementById('main'); var orderedKeys = home.sectionOrder.slice(); (data.customSections || []).forEach(function (item) { var key = 'custom:' + item.id; if (orderedKeys.indexOf(key) < 0) orderedKeys.push(key); }); var seenSections = new Set(); orderedKeys.forEach(function (key) { var id = key.indexOf('custom:') === 0 ? 'custom-' + key.slice(7) : key; var section = document.getElementById(id); if (section && id !== 'contact' && !seenSections.has(section)) { main.insertBefore(section, contact); seenSections.add(section); } }); }
    var rail = document.getElementById('story-rail');
    if (rail) {
      var storyNames = { work: 'Projects', about: 'About', skills: 'Skills', certifications: 'Certifications', education: 'Education', experience: 'Experience', achievements: 'Achievements', contact: 'Contact' };
      var customSections = data.customSections || [];
      var storyKeys = (home.sectionOrder || ['work','about','skills','certifications','education','experience','achievements']).slice();
      customSections.forEach(function (item) { var customKey = 'custom:' + item.id; if (storyKeys.indexOf(customKey) < 0) storyKeys.push(customKey); });
      storyKeys.push('contact');
      var chapters = storyKeys.map(function (key) { var isCustom = key.indexOf('custom:') === 0; var item = isCustom ? customSections.find(function (entry) { return entry.id === key.slice(7); }) : null; var id = isCustom ? 'custom-' + String(key.slice(7)).replace(/[^a-z0-9_-]/gi, '-') : key; var section = document.getElementById(id); var label = item ? item.title : storyNames[key]; return section && !section.hidden && label ? { id: id, label: label } : null; }).filter(Boolean);
      rail.innerHTML = chapters.map(function (item) { return '<a href="#' + escapeMarkup(item.id) + '" data-story-target="' + escapeMarkup(item.id) + '" aria-label="' + escapeMarkup(item.label) + '" title="' + escapeMarkup(item.label) + '"></a>'; }).join('');
      if (storyScrollHandler) {
        window.removeEventListener('scroll', storyScrollHandler);
        window.removeEventListener('resize', storyScrollHandler);
      }
      if (storyScrollFrame) cancelAnimationFrame(storyScrollFrame);
      storyScrollFrame = 0;
      if (chapters.length) {
        storyScrollHandler = function () {
          if (storyScrollFrame) return;
          storyScrollFrame = requestAnimationFrame(function () {
            storyScrollFrame = 0;
            var active = chapters[0];
            var activationLine = window.innerHeight * .36;
            chapters.forEach(function (chapter) {
              var section = document.getElementById(chapter.id);
              if (section && !section.hidden && section.getBoundingClientRect().top <= activationLine) active = chapter;
            });
            if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) active = chapters[chapters.length - 1];
            if (currentStoryTarget !== active.id) currentStoryTarget = active.id;
            rail.querySelectorAll('[data-story-target]').forEach(function (link) {
              if (link.dataset.storyTarget === active.id) link.setAttribute('aria-current', 'location');
              else link.removeAttribute('aria-current');
            });
          });
        };
        window.addEventListener('scroll', storyScrollHandler, { passive: true });
        window.addEventListener('resize', storyScrollHandler, { passive: true });
        storyScrollHandler();
      }
    }
    if (document.body) document.body.dataset.adminPreview = source || 'public';
    window.__portfolioCurrentProfile = selected && selected.id;
    window.dispatchEvent(new Event('portfolio:rendered'));
  }
  var initial = window.PORTFOLIO_INITIAL_DATA;
  if (initial) renderPortfolioSnapshot(initial, 'public');
  window.renderPortfolioSnapshot = renderPortfolioSnapshot;

  // Phase 2: Load published snapshot from Supabase public views when configured (and not inside admin preview)
  (function loadPublishedSupabase() {
    var cfg = window.PORTFOLIO_SUPABASE_CONFIG;
    if (!cfg || !cfg.url || !cfg.publishableKey || (window.location && window.location.search.indexOf('portfolio-preview=1') >= 0)) return;
    var headers = { apikey: cfg.publishableKey, Authorization: 'Bearer ' + cfg.publishableKey };
    function fetchView(name) {
      return fetch(cfg.url.replace(/\/+$/, '') + '/rest/v1/' + name + '?select=*&order=sort_order.asc', { headers: headers })
        .then(function (r) { return r.ok ? r.json() : []; });
    }
    function fetchPlain(name) {
      return fetch(cfg.url.replace(/\/+$/, '') + '/rest/v1/' + name + '?select=*', { headers: headers })
        .then(function (r) { return r.ok ? r.json() : []; });
    }
    Promise.all([
      fetchView('portfolio_public_projects'),
      fetchView('portfolio_public_profiles'),
      fetchView('portfolio_public_skills'),
      fetchView('portfolio_public_education'),
      fetchView('portfolio_public_certifications'),
      fetchView('portfolio_public_experience'),
      fetchView('portfolio_public_achievements'),
      fetchView('portfolio_public_sections'),
      fetchView('portfolio_public_social_links'),
      fetchView('portfolio_public_site_links'),
      fetchView('portfolio_public_project_assignments'),
      fetchView('portfolio_public_profile_skill_assignments'),
      fetchPlain('portfolio_public_settings')
    ]).then(function (res) {
      if (!res[1] || !res[1].length) return;
      var mapItem = function (r, idKey) { return Object.assign({}, r.payload, { id: r[idKey || 'item_id'], slug: r.slug || (r.payload && r.payload.slug), order: r.sort_order }); };
      var settings = {};
      (res[12] || []).forEach(function (row) { settings[row.setting_key] = row.payload || {}; });
      var snapshot = {
        collections: {
          projects: res[0].map(function (r) { return mapItem(r, 'project_id'); }),
          profiles: res[1].map(function (r) { return mapItem(r, 'profile_id'); }),
          skills: res[2].map(function (r) { return mapItem(r); }),
          education: res[3].map(function (r) { return mapItem(r); }),
          certifications: res[4].map(function (r) { return mapItem(r); }),
          experience: res[5].map(function (r) { return mapItem(r); }),
          achievements: res[6].map(function (r) { return mapItem(r); }),
          customSections: res[7].map(function (r) { return mapItem(r, 'section_id'); }),
          socialLinks: res[8].map(function (r) { return mapItem(r); }),
          siteLinks: res[9].map(function (r) { return mapItem(r); }),
          profileProjects: res[10].map(function (r) { return { profileId: r.profile_id, projectId: r.project_id, order: r.sort_order, presentation: r.presentation, visible: true }; }),
          profileSkills: res[11].map(function (r) { return { profileId: r.profile_id, skillId: r.skill_id, order: r.sort_order, visible: true }; })
        },
        singletons: {
          profile: settings.profile || (initial && initial.singletons.profile) || {},
          homepage: settings.homepage || (initial && initial.singletons.homepage) || {},
          footer: settings.footer || (initial && initial.singletons.footer) || {},
          resume: settings.resume || (initial && initial.singletons.resume) || {}
        }
      };
      renderPortfolioSnapshot(snapshot, 'public', window.__portfolioCurrentProfile);
    }).catch(function () {});
  })();
  var detailTransition = 0;
  var certDialog = document.getElementById('cert-preview-dialog');
  var certStage = document.getElementById('cert-preview-stage');
  var certTitle = document.getElementById('cert-preview-title');
  var certClose = document.getElementById('cert-preview-close');
  if (certDialog && certStage) {
    function closeCertPreview() { certDialog.close(); certStage.innerHTML = ''; }
    if (certClose) certClose.addEventListener('click', closeCertPreview);
    certDialog.addEventListener('click', function (event) { if (event.target === certDialog) closeCertPreview(); });
    certDialog.addEventListener('contextmenu', function (event) { event.preventDefault(); });
    certDialog.addEventListener('dragstart', function (event) { event.preventDefault(); });
    certDialog.addEventListener('keydown', function (event) {
      if ((event.ctrlKey || event.metaKey) && ['s', 'p', 'u', 'c'].indexOf(event.key.toLowerCase()) >= 0) event.preventDefault();
      if (event.key === 'PrintScreen') event.preventDefault();
    });
  }
  document.addEventListener('click', function (event) {
    var certPreviewBtn = event.target.closest('[data-cert-preview]');
    if (certPreviewBtn && certDialog && certStage) {
      var cert = (window.__portfolioCerts || [])[Number(certPreviewBtn.dataset.certPreview)];
      var asset = cert && cert.credentialAsset;
      if (!asset || !asset.url) return;
      if (certTitle) certTitle.textContent = cert.title || 'Certificate';
      var isPdf = asset.type === 'application/pdf' || /\.pdf($|\?)/i.test(asset.name || asset.url);
      if (isPdf) {
        var pdfUrl = escapeMarkup(asset.url) + (asset.url.indexOf('#') < 0 ? '#toolbar=0&navpanes=0&scrollbar=0' : '');
        certStage.innerHTML = '<iframe title="Certificate PDF preview" src="' + pdfUrl + '"></iframe><div class="cert-preview-shield" aria-hidden="true"></div>';
      } else if ((asset.type || '').indexOf('image/') === 0 || /\.(png|jpe?g|webp|avif|gif)($|\?)/i.test(asset.name || asset.url)) {
        certStage.innerHTML = '<img src="' + escapeMarkup(asset.url) + '" alt="' + escapeMarkup(cert.title || 'Certificate') + '" draggable="false"><div class="cert-preview-shield" aria-hidden="true"></div>';
      } else {
        certStage.innerHTML = '<p style="padding:24px;color:#596974;font-size:14px">Preview is available for image and PDF certificates (' + escapeMarkup(asset.name || 'file') + ').</p>';
      }
      certDialog.showModal();
      return;
    }
    var profileChoice = event.target.closest('[data-profile-choice]');
    if (profileChoice && window.__portfolioSnapshot) {
      var choice = profileChoice.dataset.profileChoice;
      if (document.body.dataset.adminPreview === 'public') { var choiceProfile = (window.__portfolioSnapshot.collections.profiles || []).find(function (item) { return item.id === choice; }); if (choiceProfile && choiceProfile.slug && window.history && window.history.replaceState) { var selectedUrl = new URL(window.location.href); selectedUrl.searchParams.set('profile', choiceProfile.slug); window.history.replaceState(null, '', selectedUrl.pathname + selectedUrl.search + selectedUrl.hash); } }
      renderPortfolioSnapshot(window.__portfolioSnapshot, document.body.dataset.adminPreview, choice); return;
    }
    if (event.target.closest('#explore-projects')) {
      var btn = document.getElementById('explore-projects'); var list = document.getElementById('extra-projects'); var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open)); btn.textContent = open ? 'Show fewer projects' : 'Explore all projects';
      if (list) {
        var reduceProjects = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (open) { list.hidden = false; list.classList.add('is-opening'); if (!reduceProjects && list.animate) list.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 260, easing: 'cubic-bezier(.2,.7,.2,1)' }); window.dispatchEvent(new Event('portfolio:content-expanded')); }
        else if (reduceProjects || !list.animate) { list.hidden = true; }
        else { var collapse = list.animate([{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-6px)' }], { duration: 180, easing: 'ease-in' }); collapse.onfinish = function () { if (btn.getAttribute('aria-expanded') === 'false') list.hidden = true; }; }
      }
      return;
    }
    var toggle = event.target.closest('[data-detail-toggle]'); var close = event.target.closest('[data-detail-close]');
    if (toggle || close) {
      var id = (toggle || close).dataset.detailToggle || close.dataset.detailClose;
      var detail = document.getElementById('project-detail-' + id);
      if (!detail) return;
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var shouldOpen = Boolean(toggle) && toggle.getAttribute('aria-expanded') !== 'true';
      var transitionId = ++detailTransition;
      function animateDetail(node, opening) {
        var running = node.__detailAnimation;
        var startHeight = running ? node.getBoundingClientRect().height : (opening ? 0 : node.getBoundingClientRect().height);
        var startOpacity = running ? Number.parseFloat(getComputedStyle(node).opacity) || 0 : (opening ? 0 : 1);
        if (running) running.cancel();
        node.hidden = false;
        node.style.overflow = 'hidden';
        node.style.height = startHeight + 'px';
        node.style.opacity = String(startOpacity);
        var endHeight = opening ? node.scrollHeight : 0;
        var animation = node.animate([
          { height: startHeight + 'px', opacity: startOpacity },
          { height: endHeight + 'px', opacity: opening ? 1 : 0 }
        ], { duration: opening ? 420 : 360, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
        node.__detailAnimation = animation;
        return animation.finished.then(function () {
          if (node.__detailAnimation !== animation) return false;
          node.__detailAnimation = null;
          animation.cancel();
          if (opening) {
            node.style.height = 'auto';
            node.style.opacity = '1';
            node.style.overflow = 'visible';
          } else {
            node.hidden = true;
            node.style.removeProperty('height');
            node.style.removeProperty('opacity');
            node.style.removeProperty('overflow');
          }
          return true;
        }).catch(function () { return false; });
      }
      function closeDetail(node) {
        var nodeId = node.id.replace('project-detail-', '');
        var project = document.getElementById(nodeId);
        document.querySelectorAll('[data-detail-toggle="' + nodeId + '"]').forEach(function (button) { button.setAttribute('aria-expanded', 'false'); });
        if (!reduce && project) {
          var projectBounds = project.getBoundingClientRect();
          if (projectBounds.top < 0 || projectBounds.bottom > window.innerHeight) {
            project.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
        function restoreDetail() {
          node.hidden = true;
          node.style.removeProperty('height');
          node.style.removeProperty('opacity');
          node.style.removeProperty('overflow');
          if (project) {
            project.classList.remove('is-detail-open');
            if (node.parentElement !== project) project.appendChild(node);
          }
          var stage = document.getElementById('project-detail-stage');
          var mount = document.getElementById('project-list');
          if (stage && mount && stage.parentElement !== mount) mount.appendChild(stage);
          window.dispatchEvent(new CustomEvent('portfolio:detail-closed', { detail: { id: nodeId } }));
        }
        if (reduce || node.hidden) { restoreDetail(); return Promise.resolve(); }
        return animateDetail(node, false).then(function (completed) { if (completed) restoreDetail(); });
      }
      var closing = [];
      document.querySelectorAll('.project-detail:not([hidden])').forEach(function (other) { if (other !== detail) closing.push(closeDetail(other)); });
      if (shouldOpen) {
        Promise.all(closing).then(function () {
          if (transitionId !== detailTransition) return;
          var project = document.getElementById(id);
          var stage = document.getElementById('project-detail-stage');
          var mount = document.getElementById('project-list');
          if (stage) {
            if (window.matchMedia('(max-width: 620px)').matches && project) project.insertAdjacentElement('afterend', stage);
            else if (mount && stage.parentElement !== mount) mount.appendChild(stage);
            if (detail.parentElement !== stage) stage.appendChild(detail);
          }
          detail.hidden = false;
          var control = document.querySelector('[data-detail-toggle="' + id + '"]');
          if (control) control.setAttribute('aria-expanded', 'true');
          if (project) project.classList.add('is-detail-open');
          if (reduce) window.dispatchEvent(new CustomEvent('portfolio:detail-opened', { detail: { id: id, element: detail } }));
          else animateDetail(detail, true).then(function (completed) { if (completed && transitionId === detailTransition) window.dispatchEvent(new CustomEvent('portfolio:detail-opened', { detail: { id: id, element: detail } })); });
        });
      } else {
        closeDetail(detail).then(function () {
          if (transitionId !== detailTransition) return;
          var opener = document.querySelector('[data-detail-toggle="' + id + '"]');
          if (opener) {
            try { opener.focus({ preventScroll: true }); }
            catch (error) { opener.focus(); }
          }
        });
      }
    }
  });
})();
