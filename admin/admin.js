(function () {
  'use strict';

  var labels = {
    overview: 'Overview', projects: 'Projects', certifications: 'Certifications', skills: 'Skills',
    education: 'Education', experience: 'Experience', achievements: 'Achievements',
    profile: 'About & Profile', media: 'Media Library', resume: 'Résumé Manager', homepage: 'Homepage Settings', preview: 'Website Preview',
    operations: 'Career tools', presentations: 'Project Presentation', profiles: 'Portfolio Profiles', profileProjects: 'Project Presentation', skillPresentations: 'Skills by Profile', customSections: 'Custom Sections', socialLinks: 'Social Links', siteLinks: 'Navigation & Footer'
  };

  function makeId(prefix) { return prefix + '-' + Math.random().toString(36).slice(2, 9); }
  function clone(value) { return value == null ? value : JSON.parse(JSON.stringify(value)); }

  var seed = {
    projects: [],
    profiles: [],
    profileProjects: [],
    profileSkills: [],
    certifications: [
      { id: 'cert-ds', title: 'Complete Data Science, Machine Learning, DL, NLP Bootcamp', issuer: 'Udemy by Krish Naik', date: 'July 2026', credentialUrl: '', description: '101.5-hour bootcamp covering core ML algorithms, model building, and NLP techniques including text classification.', credentialFile: '' },
      { id: 'cert-ml', title: 'Supervised Machine Learning: Regression and Classification', issuer: 'Coursera', date: 'June 2026', credentialUrl: '', description: 'Regression models, cost functions, gradient descent, and practical Python implementation.', credentialFile: '' },
      { id: 'cert-python', title: 'Complete Python with DSA Bootcamp + LeetCode Exercises', issuer: 'Udemy', date: '', credentialUrl: '', description: 'Hands-on practice in Python and data structures and algorithms.', credentialFile: '' },
      { id: 'cert-datafest', title: 'DataFest 2025 Volunteer', issuer: 'Pakistan Bureau of Statistics', date: '2025', credentialUrl: '', description: '', credentialFile: '' }
    ],
    skills: [
      ['Python', 'Languages'], ['SQL', 'Languages'], ['Scikit-learn', 'Machine learning'], ['TensorFlow', 'Deep learning'], ['CatBoost', 'Machine learning'], ['Pandas', 'Data science'], ['NumPy', 'Data science'], ['Feature engineering', 'Machine learning'], ['Hyperparameter tuning', 'Machine learning'], ['Model evaluation', 'Machine learning'], ['LangChain', 'Generative AI'], ['LangGraph', 'Generative AI'], ['RAG', 'Generative AI'], ['ChromaDB', 'Generative AI'], ['Prompt engineering', 'Generative AI'], ['Structured outputs', 'Generative AI'], ['LLM guardrails', 'Generative AI'], ['DagsHub', 'MLOps'], ['Docker', 'MLOps'], ['GitHub Actions', 'MLOps'], ['FastAPI', 'Backend and APIs'], ['REST APIs', 'Backend and APIs'], ['JWT authentication', 'Backend and APIs'], ['SQLAlchemy', 'Backend and APIs'], ['Alembic', 'Backend and APIs'], ['MongoDB Atlas', 'Databases'], ['PostgreSQL', 'Databases'], ['SQLite', 'Databases'], ['Data Structures and Algorithms', 'Core concepts'], ['Statistics', 'Core concepts'], ['NLP', 'Core concepts'], ['Predictive modeling', 'Core concepts'], ['Git', 'Tools'], ['GitHub', 'Tools'], ['pytest', 'Tools'], ['Streamlit', 'Tools'], ['Jupyter', 'Tools'], ['AWS basic', 'Cloud']
    ].map(function (entry) { return { id: makeId('skill'), name: entry[0], category: entry[1] }; }),
    education: [{ id: 'education-air', university: 'Air University', degree: 'Bachelor of Science in Data Science', graduationYear: '2028', coursework: 'Statistics, Machine Learning, Applied Data Engineering', location: 'Islamabad, Pakistan' }],
    experience: [],
    achievements: [{ id: 'award-smartreco', title: '8th Place Worldwide, SmartReco Build Challenge 2026', issuer: 'Krish Naik Academy Global Hackathon', date: '2026', description: 'Placed 8th worldwide with SmartReco.', url: '' }],
    media: []
  };

  var singletonSeed = {
    profile: { title: 'Data Science student', intro: 'I’m Abdullah, a Data Science student interested in understanding how data, algorithms and intelligent systems work. I enjoy exploring new ideas, experimenting with technology and turning what I learn into practical projects.', biography: 'I’m Abdullah, a Data Science student interested in understanding how data, algorithms and intelligent systems work. I enjoy exploring new ideas, experimenting with technology and turning what I learn into practical projects. I’m currently looking for a role where I can keep learning and contribute.', location: 'Islamabad, Pakistan', email: 'abdullahizaq321@gmail.com', phone: '+92 332 5785998', github: 'https://github.com/Abdullah-qazi-1', linkedin: 'https://www.linkedin.com/in/abdul1ahdatascientist/', studyLabel: 'Current study', locationLabel: 'Based in', courseworkLabel: 'Relevant coursework' },
    homepage: { heading: 'Making Sense of Complexity.', description: 'I’m Abdullah, a Data Science student interested in understanding how data, algorithms and intelligent systems work. I enjoy exploring new ideas, experimenting with technology and turning what I learn into practical projects.', featuredProjects: ['smartreco'], ctaPrimaryLabel: 'Explore My Work', ctaPrimaryUrl: '#work', ctaSecondaryLabel: 'View résumé', ctaSecondaryUrl: 'resume.pdf', visibility: { work: true, about: true, certifications: true, education: true, contact: true } },
    resume: { fileName: 'resume.pdf', url: '../resume.pdf', isTemporary: false, file: null }
  };

  var initialContent = window.PORTFOLIO_INITIAL_DATA;
  if (initialContent) {
    singletonSeed.profile = clone(initialContent.singletons.profile);
    seed.projects = clone(initialContent.collections.projects) || [];
    seed.profiles = clone(initialContent.collections.profiles) || [];
    seed.profileProjects = clone(initialContent.collections.profileProjects) || [];
    seed.skills = clone(initialContent.collections.skills) || [];
    seed.profileSkills = clone(initialContent.collections.profileSkills) || [];
    seed.certifications = clone(initialContent.collections.certifications) || [];
    seed.education = clone(initialContent.collections.education) || [];
    seed.experience = clone(initialContent.collections.experience) || [];
    seed.achievements = clone(initialContent.collections.achievements) || [];
    seed.media = clone(initialContent.collections.media) || [];
    seed.customSections = clone(initialContent.collections.customSections) || [];
    seed.socialLinks = clone(initialContent.collections.socialLinks) || [];
    seed.siteLinks = clone(initialContent.collections.siteLinks) || [];
    if (initialContent.singletons.resume) {
      singletonSeed.resume = clone(initialContent.singletons.resume);
      if (singletonSeed.resume.url === 'resume.pdf') singletonSeed.resume.url = '../resume.pdf';
    }
    singletonSeed.homepage.heading = initialContent.singletons.homepage.heading;
    singletonSeed.homepage.description = initialContent.singletons.homepage.description;
    singletonSeed.homepage.ctaPrimaryLabel = initialContent.singletons.homepage.ctaPrimaryLabel;
    singletonSeed.homepage.ctaPrimaryUrl = initialContent.singletons.homepage.ctaPrimaryUrl;
    singletonSeed.homepage.ctaSecondaryLabel = initialContent.singletons.homepage.ctaSecondaryLabel;
    singletonSeed.homepage.ctaSecondaryUrl = initialContent.singletons.homepage.ctaSecondaryUrl;
    singletonSeed.homepage.activeProfileId = initialContent.singletons.homepage.activeProfileId;
    singletonSeed.homepage.featuredProjectCount = initialContent.singletons.homepage.featuredProjectCount;
    singletonSeed.homepage.sectionOrder = clone(initialContent.singletons.homepage.sectionOrder);
    singletonSeed.homepage.visibility = clone(initialContent.singletons.homepage.visibility);
    singletonSeed.homepage.heroFocus = initialContent.singletons.homepage.heroFocus;
    singletonSeed.homepage.heroProof = initialContent.singletons.homepage.heroProof;
    singletonSeed.homepage.workflow = clone(initialContent.singletons.homepage.workflow);
    singletonSeed.homepage.sectionText = clone(initialContent.singletons.homepage.sectionText);
    singletonSeed.footer = clone(initialContent.singletons.footer);
  }
  seed.skillCategories = Array.from(new Set(seed.skills.map(function (skill) { return skill.category || 'Other'; }))).map(function (name, index) { return { id: 'cat-' + index, name: name, order: index }; });

  /* The interface depends on this adapter contract. Replace SessionPortfolioAdapter
     with a Supabase adapter implementing the same async methods when persistence is added. */
  function SessionPortfolioAdapter(initialCollections, initialSingletons) {
    this.collections = clone(initialCollections);
    this.singletons = clone(initialSingletons);
    this.published = { collections: clone(initialCollections), singletons: clone(initialSingletons) };
    this.savedDraft = clone(this.published);
    this.history = [];
  }
  SessionPortfolioAdapter.prototype.snapshot = function (source) { return clone(source === 'published' ? this.published : { collections: this.collections, singletons: this.singletons }); };
  SessionPortfolioAdapter.prototype.workflowStatus = function () {
    var current = JSON.stringify({ collections: this.collections, singletons: this.singletons });
    var published = JSON.stringify(this.published); var savedDraft = JSON.stringify(this.savedDraft);
    return { unsaved: current !== savedDraft, draft: savedDraft !== published, changed: current !== published };
  };
  SessionPortfolioAdapter.prototype.saveDraft = async function () { this.savedDraft = this.snapshot('current'); this.history.unshift({ title: 'Website draft', collection: 'preview', action: 'Saved draft', at: Date.now() }); return this.workflowStatus(); };
  SessionPortfolioAdapter.prototype.publishDraft = async function () { this.published = this.snapshot('current'); this.savedDraft = this.snapshot('published'); this.history.unshift({ title: 'Website content', collection: 'preview', action: 'Published locally', at: Date.now() }); return this.workflowStatus(); };
  SessionPortfolioAdapter.prototype.discardDraft = async function () { this.collections = clone(this.published.collections); this.singletons = clone(this.published.singletons); this.savedDraft = this.snapshot('published'); this.history.unshift({ title: 'Website draft', collection: 'preview', action: 'Discarded draft', at: Date.now() }); return this.workflowStatus(); };
  SessionPortfolioAdapter.prototype.list = async function (collection) { return (this.collections[collection] || []).slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); }); };
  SessionPortfolioAdapter.prototype.get = async function (collection, id) { return (this.collections[collection] || []).find(function (item) { return item.id === id; }) || null; };
  SessionPortfolioAdapter.prototype.create = async function (collection, record) {
    var item = Object.assign({ id: makeId(collection.slice(0, 4)), updatedAt: Date.now() }, record);
    if (!this.collections[collection]) this.collections[collection] = [];
    this.collections[collection].push(item);
    this.history.unshift({ title: item.title || item.name || item.degree || 'New content', collection: collection, action: 'Added', at: Date.now() });
    return item;
  };
  SessionPortfolioAdapter.prototype.update = async function (collection, id, changes) {
    var item = await this.get(collection, id);
    if (!item) throw new Error('This item could not be found.');
    Object.assign(item, changes, { updatedAt: Date.now() });
    this.history.unshift({ title: item.title || item.name || item.degree || 'Content', collection: collection, action: 'Updated', at: Date.now() });
    return item;
  };
  SessionPortfolioAdapter.prototype.remove = async function (collection, id) {
    var list = this.collections[collection] || [];
    var index = list.findIndex(function (item) { return item.id === id; });
    if (index < 0) throw new Error('This item could not be found.');
    var item = list.splice(index, 1)[0];
    this.history.unshift({ title: item.title || item.name || item.degree || 'Content', collection: collection, action: 'Removed', at: Date.now() });
    return item;
  };
  SessionPortfolioAdapter.prototype.duplicate = async function (collection, id) {
    var original = await this.get(collection, id);
    if (!original) throw new Error('This item could not be found.');
    var copy = Object.assign({}, original, { id: makeId(collection.slice(0, 4)), title: (original.title || original.name || 'Item') + ' copy', name: original.name ? original.name + ' copy' : original.name, updatedAt: Date.now() });
    if (collection === 'projects') copy.status = 'draft';
    this.collections[collection].push(copy);
    this.history.unshift({ title: copy.title || copy.name || 'Content copy', collection: collection, action: 'Duplicated', at: Date.now() });
    return copy;
  };
  SessionPortfolioAdapter.prototype.move = async function (collection, id, delta) {
    var list = await this.list(collection);
    var index = list.findIndex(function (item) { return item.id === id; });
    var next = index + delta;
    if (index < 0 || next < 0 || next >= list.length) return false;
    var firstOrder = list[index].order || index + 1;
    var secondOrder = list[next].order || next + 1;
    list[index].order = secondOrder;
    list[next].order = firstOrder;
    list[index].updatedAt = list[next].updatedAt = Date.now();
    this.history.unshift({ title: list[index].title, collection: collection, action: 'Reordered', at: Date.now() });
    return true;
  };
  SessionPortfolioAdapter.prototype.getSingleton = async function (key) { return this.singletons[key]; };
  SessionPortfolioAdapter.prototype.setSingleton = async function (key, value) { this.singletons[key] = value; this.history.unshift({ title: key === 'homepage' ? 'Homepage settings' : key === 'profile' ? 'About and profile' : 'Résumé', collection: key, action: 'Updated', at: Date.now() }); return value; };
  SessionPortfolioAdapter.prototype.recent = async function () { return this.history.slice(0, 8); };
  SessionPortfolioAdapter.prototype.addMedia = async function (files) {
    var self = this;
    var items = await Promise.all(Array.from(files).map(async function (file) {
      var url = URL.createObjectURL(file);
      var dimensions = await new Promise(function (resolve) {
        var image = new Image(); image.onload = function () { resolve({ width: image.naturalWidth, height: image.naturalHeight }); }; image.onerror = function () { resolve({ width: 0, height: 0 }); }; image.src = url;
      });
      return { id: makeId('media'), name: file.name, type: file.type, size: file.size, url: url, width: dimensions.width, height: dimensions.height, file: file, isTemporary: true, createdAt: Date.now() };
    }));
    self.collections.media.push.apply(self.collections.media, items);
    return items;
  };
  SessionPortfolioAdapter.prototype.replaceMedia = async function (id, file) {
    var list = this.collections.media;
    var index = list.findIndex(function (item) { return item.id === id; });
    if (index < 0) throw new Error('This media item could not be found.');
    var replacement = (await this.addMedia([file]))[0];
    var addedIndex = list.findIndex(function (item) { return item.id === replacement.id; });
    var old = list[index]; list[index] = Object.assign({}, replacement, { id: old.id }); list.splice(addedIndex, 1);
    if (old.url && old.url.indexOf('blob:') === 0) URL.revokeObjectURL(old.url);
    return list[index];
  };
  SessionPortfolioAdapter.prototype.removeMedia = async function (id) {
    var removed = await this.remove('media', id);
    if (removed.url && removed.url.indexOf('blob:') === 0) URL.revokeObjectURL(removed.url);
    return removed;
  };

  function PortfolioService(adapter) { this.adapter = adapter; }
  ['list', 'get', 'create', 'update', 'remove', 'duplicate', 'move', 'getSingleton', 'setSingleton', 'recent', 'addMedia', 'replaceMedia', 'removeMedia', 'snapshot', 'workflowStatus', 'saveDraft', 'publishDraft', 'discardDraft'].forEach(function (method) { PortfolioService.prototype[method] = function () { var result = this.adapter[method].apply(this.adapter, arguments); if (['create', 'update', 'remove', 'duplicate', 'move', 'setSingleton', 'addMedia', 'replaceMedia', 'removeMedia'].indexOf(method) >= 0) Promise.resolve(result).then(function () { refreshWorkflowControls(); refreshPreviewIfOpen(); }); return result; }; });
  var service = new PortfolioService(new SessionPortfolioAdapter(seed, singletonSeed));
  var pageContent = document.getElementById('page-content');
  var dialog = document.getElementById('editor-dialog');
  var dialogContent = document.getElementById('dialog-content');
  var toastRegion = document.getElementById('toast-region');
  var currentPage = 'overview';
  var currentPreviewProfileId = '';
  var currentSkillsProfileId = '';
  var tempUrls = [];

  function escapeHtml(value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]; }); }
  function safeHref(value) { return /^https:\/\//i.test(value || '') || /^mailto:/i.test(value || '') || /^#/.test(value || '') || /^\.\.\//.test(value || '') || /^resume\.pdf$/i.test(value || '') ? value : ''; }
  function niceBytes(size) { if (size < 1024) return size + ' B'; if (size < 1048576) return (size / 1024).toFixed(1) + ' KB'; return (size / 1048576).toFixed(1) + ' MB'; }
  function toast(message, isError) { var item = document.createElement('div'); item.className = 'toast' + (isError ? ' is-error' : ''); item.innerHTML = '<i aria-hidden="true"></i><span>' + escapeHtml(message) + '</span>'; toastRegion.appendChild(item); window.setTimeout(function () { item.style.opacity = '0'; item.style.transform = 'translateY(5px)'; window.setTimeout(function () { item.remove(); }, 220); }, 3200); }
  function pageHeading(title, description, action) { return '<div class="page-heading"><div class="page-heading-copy"><p class="page-eyebrow">Content studio</p><h1>' + escapeHtml(title) + '</h1><p>' + escapeHtml(description) + '</p></div>' + (action || '') + '</div>'; }
  function addButton(type, label) { return '<button class="button button-primary" data-action="add" data-type="' + type + '"><span aria-hidden="true">＋</span>' + escapeHtml(label) + '</button>'; }
  function iconSvg(kind) {
    var paths = {
      projects: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9h8M8 13h6M8 17h4"/>',
      certifications: '<path d="M7 3.5h10a2 2 0 0 1 2 2v15l-7-3.5-7 3.5v-15a2 2 0 0 1 2-2Z"/><path d="M9 8h6"/>',
      skills: '<path d="m12 3 2.2 5 5.3.7-3.8 3.7.9 5.3-4.6-2.5-4.7 2.5.9-5.3-3.8-3.7 5.3-.7L12 3Z"/>',
      achievements: '<circle cx="12" cy="8" r="5"/><path d="m9 12-1 8 4-2 4 2-1-8"/>',
      education: '<path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M6 11v5c4 3 8 3 12 0v-5"/>',
      experience: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3M4 12h16"/>',
      media: '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m5 18 5-5 3 3 2.5-2.5L19 17"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (paths[kind] || paths.projects) + '</svg>';
  }

  async function renderOverview() {
    var collections = ['projects', 'certifications', 'skills', 'achievements'];
    var counts = {};
    await Promise.all(collections.map(async function (key) { counts[key] = (await service.list(key)).length; }));
    var recent = await service.recent();
    var sections = await service.getSingleton('homepage');
    var seedPrompt = service.adapter && service.adapter.isSupabase && Number((sections || {})._portfolioSeedVersion) !== 1
      ? '<section class="notice-card" style="margin:17px 0"><div><strong>Import your existing portfolio</strong><p>Copy the current website content into this private Supabase draft. This adds projects, profiles, skills, education, certifications, links, and settings. It will not publish them.</p></div><button class="button button-primary" type="button" data-action="import-initial-content">Import to draft</button></section>'
      : '';
    var metrics = [
      ['Projects', counts.projects, 'Portfolio case studies', 'projects'],
      ['Certifications', counts.certifications, 'Courses and credentials', 'certifications'],
      ['Skills', counts.skills, 'Across technical categories', 'skills'],
      ['Achievements', counts.achievements, 'Awards and recognition', 'achievements']
    ];
    return pageHeading('Good to see you, Abdullah', 'Manage your portfolio content from one place.') + seedPrompt +
      '<div class="metric-grid">' + metrics.map(function (item) { return '<article class="card metric-card"><div class="metric-top"><span>' + item[0] + '</span><span class="metric-icon">' + iconSvg(item[3]) + '</span></div><strong class="metric-value">' + item[1] + '</strong><span class="metric-note">' + item[2] + '</span></article>'; }).join('') + '</div>' +
      '<div class="overview-grid"><section class="card"><div class="card-header"><div><h2>Recently updated</h2><p>Changes made during this session</p></div><span class="muted">' + recent.length + ' items</span></div>' + (recent.length ? '<div class="activity-list">' + recent.map(function (entry) { return '<div class="activity-row"><span class="activity-icon">' + iconSvg(entry.collection) + '</span><div class="activity-copy"><strong>' + escapeHtml(entry.title) + '</strong><span>' + escapeHtml(entry.action + ' in ' + (labels[entry.collection] || entry.collection)) + '</span></div><span class="activity-date">Just now</span></div>'; }).join('') + '</div>' : '<div class="table-empty"><span class="empty-icon">↗</span><h3>Your updates will show here</h3><p>New items, edits, and ordering changes will appear in this activity list while this admin session is open.</p></div>') + '</section>' +
      '<section class="card"><div class="card-header"><div><h2>Quick actions</h2><p>Create portfolio content</p></div></div><div class="quick-actions"><button class="quick-action" data-action="add" data-type="projects"><span class="quick-action-icon">＋</span><span><strong>Add a project</strong><small>Create a new case study</small></span></button><button class="quick-action" data-action="add" data-type="certifications"><span class="quick-action-icon">＋</span><span><strong>Add a certification</strong><small>Keep your learning current</small></span></button><button class="quick-action" data-action="add" data-type="achievements"><span class="quick-action-icon">＋</span><span><strong>Add an achievement</strong><small>Record a milestone</small></span></button></div></section></div>' +
      '<section class="card" style="margin-top:17px"><div class="card-header"><div><h2>Website content</h2><p>Manage the sections and records shown in your portfolio</p></div><span class="status status-current">' + Object.values(sections.visibility || {}).filter(Boolean).length + ' sections visible</span></div><div class="content-overview">' + [['Projects', 'projects', counts.projects], ['Certifications', 'certifications', counts.certifications], ['Skills', 'skills', counts.skills], ['Education', 'education', (await service.list('education')).length], ['Experience', 'experience', (await service.list('experience')).length], ['Achievements', 'achievements', counts.achievements], ['About & Profile', 'profile', 'Ready'], ['Media Library', 'media', (await service.list('media')).length], ['Résumé Manager', 'resume', 'Current file'], ['Homepage Settings', 'homepage', 'Configured']].map(function (entry) { return '<a class="overview-link" href="#' + entry[1] + '" data-page-link="' + entry[1] + '"><strong>' + entry[0] + '</strong><span>' + entry[2] + (typeof entry[2] === 'number' ? ' items' : '') + '</span></a>'; }).join('') + '</div></section>';
  }

  var moduleDefinitions = {
    projects: { title: 'Projects', description: 'Showcase the systems you have designed and built.', add: 'Add project', search: 'Search projects', filters: [['status', 'All statuses', [['published', 'Published'], ['draft', 'Draft']]], ['category', 'All categories', 'dynamic']], headers: ['Project', 'Category', 'Status', 'Profile assignment', 'Actions'], collection: 'projects' },
    certifications: { title: 'Certifications', description: 'Manage courses, credentials, and certificate links.', add: 'Add certification', search: 'Search certifications', filters: [['issuer', 'All issuers', 'dynamic']], headers: ['Certification', 'Issuer', 'Date', 'Credential', 'Actions'], collection: 'certifications' },
    skills: { title: 'Skills', description: 'Edit central skill records and place each skill in a meaningful category.', add: 'Add skill', search: 'Search skills', filters: [['category', 'All categories', 'dynamic']], headers: ['Skill', 'Category', 'Actions'], collection: 'skills' },
    education: { title: 'Education', description: 'Manage universities, degrees, graduation dates, and coursework.', add: 'Add education', search: 'Search education', filters: [], headers: ['Degree', 'University', 'Graduation', 'Coursework', 'Actions'], collection: 'education' },
    experience: { title: 'Experience', description: 'Add internships, jobs, and the responsibilities you want to share.', add: 'Add experience', search: 'Search experience', filters: [['type', 'All types', 'dynamic']], headers: ['Role', 'Organization', 'Type', 'Dates', 'Actions'], collection: 'experience' },
    achievements: { title: 'Achievements', description: 'Keep awards, rankings, and accomplishments in one place.', add: 'Add achievement', search: 'Search achievements', filters: [], headers: ['Achievement', 'Organization', 'Date', 'Link', 'Actions'], collection: 'achievements' },
    profiles: { title: 'Portfolio Profiles', description: 'Edit distinct role-focused headlines, introductions, and URL slugs.', add: 'Add profile', search: 'Search profiles', filters: [], headers: ['Profile', 'Role', 'Featured count', 'Actions'], collection: 'profiles' },
    customSections: { title: 'Custom Sections', description: 'Add reusable content sections without editing the site source.', add: 'Add section', search: 'Search sections', filters: [], headers: ['Section', 'Content', 'Visibility', 'Actions'], collection: 'customSections' },
    socialLinks: { title: 'Social Links', description: 'Manage labels, destinations, visibility, and ordering for social profiles.', add: 'Add social link', search: 'Search social links', filters: [], headers: ['Label', 'URL', 'Visibility', 'Actions'], collection: 'socialLinks' },
    siteLinks: { title: 'Navigation & Footer', description: 'Edit navigation and footer links without hardcoded social destinations.', add: 'Add site link', search: 'Search site links', filters: [['placement', 'All placements', [['navigation', 'Navigation'], ['footer', 'Footer']]]], headers: ['Label', 'Placement', 'URL', 'Visibility', 'Actions'], collection: 'siteLinks' }
  };

  function getTitle(item, type) { return item.title || item.name || item.degree || item.role || (type === 'education' ? 'Education' : 'Untitled'); }
  function renderProjectRow(item) {
    var thumb = item.cover && item.cover.url ? '<img src="' + escapeHtml(item.cover.url) + '" alt="">' : escapeHtml((item.title || 'P').slice(0, 1));
    return '<tr><td><div class="table-primary"><span class="table-thumb">' + thumb + '</span><span class="table-name"><strong>' + escapeHtml(item.title) + '</strong><small>' + escapeHtml((item.technologies || []).slice(0, 3).join(', ')) + '</small></span></div></td><td class="table-subtle">' + escapeHtml(item.category) + '</td><td><span class="status status-' + (item.status === 'draft' ? 'draft' : 'published') + '">' + escapeHtml(item.status === 'draft' ? 'Draft' : 'Published') + '</span></td><td><button class="button button-light button-sm" data-page-link="presentations">Manage per profile</button></td><td><div class="table-actions"><button class="icon-button" data-action="preview" data-type="projects" data-id="' + escapeHtml(item.id) + '" aria-label="Preview ' + escapeHtml(item.title) + '">Preview</button><button class="icon-button" data-action="edit" data-type="projects" data-id="' + escapeHtml(item.id) + '" aria-label="Edit ' + escapeHtml(item.title) + '">Edit</button><button class="icon-button" data-action="duplicate" data-type="projects" data-id="' + escapeHtml(item.id) + '" aria-label="Duplicate ' + escapeHtml(item.title) + '">Copy</button><button class="icon-button" data-action="delete" data-type="projects" data-id="' + escapeHtml(item.id) + '" aria-label="Delete ' + escapeHtml(item.title) + '">Delete</button></div></td></tr>';
  }
  function renderGenericRow(type, item) {
    var title = getTitle(item, type);
    var actionSet = '<div class="table-actions"><button class="button button-light button-sm" data-action="edit" data-type="' + type + '" data-id="' + escapeHtml(item.id) + '">Edit</button><button class="icon-button" data-action="delete" data-type="' + type + '" data-id="' + escapeHtml(item.id) + '" aria-label="Delete ' + escapeHtml(title) + '"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 4v5m4-5v5"/></svg></button></div>';
    if (type === 'certifications') return '<tr><td><div class="table-name"><strong>' + escapeHtml(item.title) + '</strong><small>' + escapeHtml(item.description || 'No description added') + '</small></div></td><td class="table-subtle">' + escapeHtml(item.issuer) + '</td><td class="table-date">' + escapeHtml(item.date || 'Not set') + '</td><td>' + (safeHref(item.credentialUrl) ? '<a class="row-link" href="' + escapeHtml(safeHref(item.credentialUrl)) + '" target="_blank" rel="noopener noreferrer">Open credential</a>' : '<span class="table-subtle">No link</span>') + '</td><td>' + actionSet + '</td></tr>';
    if (type === 'skills') return '<tr><td><strong>' + escapeHtml(item.name) + '</strong></td><td><span class="status status-current">' + escapeHtml(item.category) + '</span></td><td>' + actionSet + '</td></tr>';
    if (type === 'education') return '<tr><td><strong>' + escapeHtml(item.degree) + '</strong></td><td class="table-subtle">' + escapeHtml(item.university + (item.location ? ', ' + item.location : '')) + '</td><td class="table-subtle">' + escapeHtml(item.graduationYear || 'Not set') + '</td><td class="table-subtle">' + escapeHtml(item.coursework || 'Not added') + '</td><td>' + actionSet + '</td></tr>';
    if (type === 'experience') return '<tr><td><strong>' + escapeHtml(item.role) + '</strong></td><td class="table-subtle">' + escapeHtml(item.organization) + '</td><td>' + escapeHtml(item.type || 'Not set') + '</td><td class="table-subtle">' + escapeHtml([item.startDate, item.endDate || (item.current ? 'Present' : '')].filter(Boolean).join(' to ') || 'Not set') + '</td><td>' + actionSet + '</td></tr>';
    if (type === 'achievements') return '<tr><td><div class="table-name"><strong>' + escapeHtml(item.title) + '</strong><small>' + escapeHtml(item.description || '') + '</small></div></td><td class="table-subtle">' + escapeHtml(item.issuer) + '</td><td class="table-date">' + escapeHtml(item.date || 'Not set') + '</td><td>' + (safeHref(item.url) ? '<a class="row-link" href="' + escapeHtml(safeHref(item.url)) + '" target="_blank" rel="noopener noreferrer">Open link</a>' : '<span class="table-subtle">No link</span>') + '</td><td>' + actionSet + '</td></tr>';
    var description = item.body || item.intro || item.category || item.placement || '';
    return '<tr><td><div class="table-name"><strong>' + escapeHtml(title || item.label || item.name || item.university) + '</strong><small>' + escapeHtml(description) + '</small></div></td><td class="table-subtle">' + escapeHtml(item.title || item.url || item.featuredProjectCount || '') + '</td><td><span class="status status-current">' + escapeHtml(item.visible === false ? 'Hidden' : 'Visible') + '</span></td><td>' + actionSet + '</td></tr>';
  }

  function filterMarkup(def, items) {
    return (def.filters || []).map(function (filter) {
      var values = filter[2] === 'dynamic' ? Array.from(new Set(items.map(function (item) { return item[filter[0]]; }).filter(Boolean))).sort() : filter[2];
      return '<select class="filter-select" data-filter="' + filter[0] + '" aria-label="Filter by ' + filter[0] + '"><option value="">' + filter[1] + '</option>' + values.map(function (value) { var pair = Array.isArray(value) ? value : [value, value]; return '<option value="' + escapeHtml(pair[0]) + '">' + escapeHtml(pair[1]) + '</option>'; }).join('') + '</select>';
    }).join('');
  }

  async function renderModule(type) {
    var def = moduleDefinitions[type];
    var items = await service.list(def.collection);
    var count = items.length;
    var tableHead = '<thead><tr>' + def.headers.map(function (head) { return '<th scope="col">' + head + '</th>'; }).join('') + '</tr></thead>';
    var bodyRows = type === 'projects' ? items.map(renderProjectRow).join('') : items.map(function (item) { return renderGenericRow(type, item); }).join('');
    var empty = '<div class="table-empty"><span class="empty-icon">＋</span><h3>No ' + escapeHtml(type) + ' yet</h3><p>Add your first ' + escapeHtml(type.replace(/ies$/, 'y').replace(/s$/, '')) + ' when you are ready. Records stay private in your draft until published.</p>' + addButton(type, def.add) + '</div>';
    var table = count ? '<div class="table-wrap" role="region" aria-label="Scrollable content table" tabindex="0"><table class="data-table">' + tableHead + '<tbody id="table-body">' + bodyRows + '</tbody></table></div><div class="table-empty" id="filter-empty" hidden><h3>No matches found</h3><p>Try another search term or adjust the filter.</p></div>' : empty;
    var categorySection = '';
    if (type === 'skills') {
      var categories = await service.list('skillCategories');
      var catRows = categories.map(function (cat, index) {
        var usedCount = items.filter(function (s) { return (s.category || 'Other') === cat.name; }).length;
        return '<div class="skill-cat-row" data-cat-id="' + escapeHtml(cat.id) + '"><div><strong>' + escapeHtml(cat.name) + '</strong><small>' + usedCount + (usedCount === 1 ? ' skill' : ' skills') + '</small></div><div class="table-actions"><button type="button" class="icon-button" data-cat-move="-1" data-cat-id="' + escapeHtml(cat.id) + '" aria-label="Move category up" ' + (index === 0 ? 'disabled' : '') + '>↑</button><button type="button" class="icon-button" data-cat-move="1" data-cat-id="' + escapeHtml(cat.id) + '" aria-label="Move category down" ' + (index === categories.length - 1 ? 'disabled' : '') + '>↓</button><button type="button" class="button button-light button-sm" data-action="rename-category" data-id="' + escapeHtml(cat.id) + '">Rename</button><button type="button" class="icon-button" data-action="delete-category" data-id="' + escapeHtml(cat.id) + '" aria-label="Delete category ' + escapeHtml(cat.name) + '"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 4v5m4-5v5"/></svg></button></div></div>';
      }).join('');
      categorySection = '<section class="card skill-categories-card"><div class="card-header"><div><h2>Skill Categories</h2><p>Create, rename, reorder, or safely remove categories.</p></div><form id="add-category-form" class="inline-cat-form"><input type="text" name="categoryName" placeholder="New category name" aria-label="New category name" required><button type="submit" class="button button-light button-sm">Add category</button></form></div><div class="skill-cat-list">' + (catRows || '<p class="table-subtle" style="padding:12px 16px">No categories yet.</p>') + '</div></section>';
    }
    return pageHeading(def.title, def.description, addButton(type, def.add)) + categorySection + '<div class="module-toolbar"><div class="toolbar-controls"><label class="search-field"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.7"/><path d="m16 16 4.5 4.5"/></svg><input type="search" id="module-search" placeholder="' + escapeHtml(def.search) + '" aria-label="' + escapeHtml(def.search) + '"></label>' + filterMarkup(def, items) + '</div><span class="muted" id="result-count">' + count + (count === 1 ? ' item' : ' items') + '</span></div><section class="card table-card">' + table + '</section>';
  }

  function field(name, label, value, options) {
    options = options || {};
    var type = options.type || 'text';
    var required = options.required ? ' required' : '';
    var placeholder = options.placeholder ? ' placeholder="' + escapeHtml(options.placeholder) + '"' : '';
    var help = options.help ? '<small class="field-help">' + escapeHtml(options.help) + '</small>' : '';
    var control;
    if (type === 'textarea') control = '<textarea name="' + name + '"' + required + placeholder + '>' + escapeHtml(value || '') + '</textarea>';
    else if (type === 'select') control = '<select name="' + name + '"' + required + '>' + options.choices.map(function (item) { return '<option value="' + escapeHtml(item[0]) + '" ' + (String(value || '') === String(item[0]) ? 'selected' : '') + '>' + escapeHtml(item[1]) + '</option>'; }).join('') + '</select>';
    else control = '<input type="' + type + '" name="' + name + '" value="' + escapeHtml(value || '') + '"' + required + placeholder + (options.accept ? ' accept="' + options.accept + '"' : '') + (options.multiple ? ' multiple' : '') + '>';
    return '<div class="field ' + (options.full ? 'field-full' : '') + '"><label for="field-' + name + '">' + escapeHtml(label) + '</label>' + control.replace('name="' + name + '"', 'id="field-' + name + '" name="' + name + '"') + help + '</div>';
  }
  function switchField(name, title, description, checked) { return '<label class="toggle-row"><span><strong>' + escapeHtml(title) + '</strong><small>' + escapeHtml(description) + '</small></span><span class="switch"><input type="checkbox" name="' + name + '" ' + (checked ? 'checked' : '') + '><span></span></span></label>'; }
  function mediaPickerMarkup(name, label, mediaList, selectedIds, multiple, helpText) {
    if (!mediaList || !mediaList.length) {
      return '<div class="field field-full"><span class="field-label">' + escapeHtml(label) + '</span><small class="field-help">No images in Media Library yet. Upload images in Media Library or use the file input above.</small></div>';
    }
    var selectedSet = new Set(Array.isArray(selectedIds) ? selectedIds : (selectedIds ? [selectedIds] : []));
    var choices = mediaList.map(function (item) {
      var checked = selectedSet.has(item.id) ? ' checked' : '';
      var badge = item.isTemporary !== false ? 'Temporary' : 'Persistent';
      return '<label class="media-picker-item"><input type="' + (multiple ? 'checkbox' : 'radio') + '" name="' + escapeHtml(name) + '" value="' + escapeHtml(item.id) + '"' + checked + '><img src="' + escapeHtml(item.url) + '" alt="' + escapeHtml(item.name) + '"><span><strong>' + escapeHtml(item.name) + '</strong><small>' + badge + (item.tags ? ' · ' + escapeHtml(item.tags) : '') + '</small></span></label>';
    }).join('');
    var clearOption = !multiple ? '<label class="media-picker-item media-picker-none"><input type="radio" name="' + escapeHtml(name) + '" value=""' + (!selectedSet.size ? ' checked' : '') + '><span><strong>None / keep current</strong><small>Do not override</small></span></label>' : '';
    return '<div class="field field-full"><span class="field-label">' + escapeHtml(label) + '</span><input type="search" class="media-picker-search" placeholder="Search images or tags" aria-label="Search ' + escapeHtml(label) + '"><div class="media-picker-grid">' + clearOption + choices + '</div>' + (helpText ? '<small class="field-help">' + escapeHtml(helpText) + '</small>' : '') + '</div>';
  }

  function editorFields(type, item, context) {
    item = item || {};
    context = context || {};
    var mediaList = context.media || [];
    var categories = context.categories || [];
    if (type === 'projects') {
      var currentCoverId = item.cover && item.cover.mediaId ? item.cover.mediaId : '';
      var currentShotIds = (item.screenshots || []).map(function (shot) { return shot.mediaId; }).filter(Boolean);
      return field('title', 'Project title', item.title, { required: true }) + field('category', 'Project category', item.category, { required: true }) + field('description', 'Short description', item.description, { type: 'textarea', full: true, required: true }) + field('details', 'Project details', item.details, { type: 'textarea', full: true, help: 'Only add details supported by your project work.' }) + field('problem', 'Problem', item.problem, { type: 'textarea', full: true }) + field('solution', 'Solution', item.solution, { type: 'textarea', full: true }) + field('implementation', 'What I implemented', item.implementation, { type: 'textarea', full: true }) + field('features', 'Technical contributions', (item.features || []).join('\n'), { type: 'textarea', full: true, help: 'One verified feature or contribution per line.' }) + field('technologies', 'Technologies', (item.technologies || []).join(', '), { full: true, placeholder: 'Python, FastAPI, LangGraph' }) + field('github', 'GitHub URL', item.github, { type: 'url', placeholder: 'https://github.com/…' }) + field('demo', 'Live demo URL', item.demo, { type: 'url', placeholder: 'https://…' }) + field('award', 'Award or recognition', item.award, { placeholder: 'Only add a verified result' }) + field('status', 'Publication status', item.status || 'draft', { type: 'select', choices: [['draft', 'Draft'], ['published', 'Published']] }) + field('coverFile', 'Cover image (temporary session upload)', '', { type: 'file', accept: 'image/*', full: true, help: item.cover ? 'Current image: ' + item.cover.name + (item.cover.isTemporary !== false ? ' (temporary session preview)' : ' (persistent)') + '. Choose a file to replace it.' : 'Choose an image file for a temporary session preview.' }) + mediaPickerMarkup('mediaCoverId', 'Or select cover from Media Library', mediaList, currentCoverId, false, 'Selecting an image here links it from your Media Library.') + field('screenshots', 'Project screenshots (temporary session upload)', '', { type: 'file', accept: 'image/*', multiple: true, full: true, help: 'Select multiple screenshots. Uploaded files are temporary previews for this session.' }) + mediaPickerMarkup('mediaShotIds', 'Or add screenshots from Media Library', mediaList, currentShotIds, true) + (item.screenshots && item.screenshots.length ? '<div class="preview-list field-full existing-screenshots">' + item.screenshots.map(function (shot, index) { return '<figure class="upload-preview" data-shot-index="' + index + '"><img src="' + escapeHtml(shot.url) + '" alt="' + escapeHtml(shot.name) + '"><figcaption>' + escapeHtml(shot.name) + '</figcaption><button type="button" data-remove-existing-shot="' + index + '" aria-label="Remove screenshot ' + escapeHtml(shot.name) + '">×</button></figure>'; }).join('') + '</div>' : '') + '<div class="preview-list field-full" id="file-preview-list"></div>';
    }
    if (type === 'certifications') {
      var currentCertMediaId = item.credentialAsset && item.credentialAsset.mediaId ? item.credentialAsset.mediaId : '';
      return field('title', 'Certificate title', item.title, { required: true }) + field('issuer', 'Issuing organization', item.issuer, { required: true }) + field('date', 'Date earned', item.date, { placeholder: 'Month and year' }) + field('credentialUrl', 'Credential URL', item.credentialUrl, { type: 'url', placeholder: 'https://…' }) + field('description', 'Description', item.description, { type: 'textarea', full: true }) + field('credentialUpload', 'Certificate file (temporary session upload)', '', { type: 'file', accept: 'image/*,.pdf,application/pdf', full: true, help: item.credentialFile ? 'Current file: ' + item.credentialFile + '. Choose a replacement if needed.' : 'Choose a certificate image or PDF for a temporary session preview.' }) + mediaPickerMarkup('mediaCredentialId', 'Or select certificate image from Media Library', mediaList, currentCertMediaId, false) + (item.credentialAsset ? '<div class="field-full current-credential"><span class="field-label">Current certificate preview</span>' + (item.credentialAsset.type === 'application/pdf' ? '<a class="text-link" href="' + escapeHtml(item.credentialAsset.url) + '" target="_blank" rel="noopener noreferrer">Open ' + escapeHtml(item.credentialAsset.name) + '</a>' : '<img class="credential-preview-image" src="' + escapeHtml(item.credentialAsset.url) + '" alt="Certificate preview">') + '</div>' : '') + '<div id="credential-preview" class="field-help field-full"></div>';
    }
    if (type === 'skills') {
      var catChoices = categories.map(function (c) { return [c.name, c.name]; });
      if (item.category && !catChoices.some(function (pair) { return pair[0] === item.category; })) catChoices.push([item.category, item.category]);
      if (!catChoices.length) catChoices.push(['Other', 'Other']);
      return field('name', 'Skill name', item.name, { required: true }) + field('category', 'Category', item.category || catChoices[0][0], { type: 'select', required: true, choices: catChoices, help: 'Manage or add categories on the Skills page.' });
    }
    if (type === 'education') return field('university', 'University or institution', item.university, { required: true }) + field('degree', 'Degree', item.degree, { required: true }) + field('graduationYear', 'Graduation year', item.graduationYear, { placeholder: 'Expected 2028' }) + field('location', 'Location', item.location) + field('coursework', 'Relevant coursework', item.coursework, { type: 'textarea', full: true });
    if (type === 'experience') return field('role', 'Role or position', item.role, { required: true }) + field('organization', 'Organization', item.organization, { required: true }) + field('type', 'Experience type', item.type, { placeholder: 'Internship, part time, contract…' }) + field('startDate', 'Start date', item.startDate, { placeholder: 'Month and year' }) + field('endDate', 'End date', item.endDate, { placeholder: 'Month and year' }) + '<div class="field field-full">' + switchField('current', 'Current position', 'Mark this role as ongoing.', Boolean(item.current)) + '</div>' + field('responsibilities', 'Responsibilities', item.responsibilities, { type: 'textarea', full: true, help: 'Use a new line for each responsibility.' }) + field('url', 'Organization or role URL', item.url, { type: 'url', full: true });
    if (type === 'achievements') return field('title', 'Achievement', item.title, { required: true }) + field('issuer', 'Organization or event', item.issuer, { required: true }) + field('date', 'Date', item.date, { placeholder: 'Year or month and year' }) + field('url', 'Reference URL', item.url, { type: 'url', full: true }) + field('description', 'Description', item.description, { type: 'textarea', full: true });
    if (type === 'profiles') return field('name', 'Profile name', item.name, { required: true }) + field('slug', 'Profile URL slug', item.slug, { required: true, placeholder: 'ai-ml', help: 'Used as ?profile=slug. Keep this short and URL safe.' }) + field('title', 'Identity line', item.title, { required: true, help: 'Use a factual description such as “Data Science student”.' }) + field('headline', 'Profile headline', item.headline, { required: true, full: true }) + field('intro', 'Profile introduction', item.intro, { type: 'textarea', full: true, required: true }) + field('focus', 'Profile focus line', item.focus, { full: true }) + field('featuredProjectCount', 'Featured project count', item.featuredProjectCount || 3, { type: 'number', required: true, help: 'The profile can include any number of projects. This controls the prominent subset.' });
    if (type === 'customSections') {
      var currentSectionMediaId = item.image && item.image.mediaId ? item.image.mediaId : '';
      return field('title', 'Section title', item.title, { required: true }) + field('eyebrow', 'Small label', item.eyebrow) + field('body', 'Section content', item.body, { type: 'textarea', full: true, required: true }) + field('imageFile', 'Section image (temporary session upload)', '', { type: 'file', accept: 'image/*', full: true, help: item.image ? 'Current image: ' + item.image.name + '. Choose a file to replace it.' : 'Optional image. Uploaded files are previewed locally for this session.' }) + mediaPickerMarkup('mediaImageId', 'Or select section image from Media Library', mediaList, currentSectionMediaId, false) + field('imageAlt', 'Image description', item.image && item.image.alt, { full: true, help: 'Describe the image for visitors using assistive technology.' }) + (item.image && item.image.url ? '<div class="field-full current-custom-image"><img class="credential-preview-image" src="' + escapeHtml(item.image.url) + '" alt="' + escapeHtml(item.image.alt || item.title || '') + '"></div>' : '') + '<div id="file-preview-list" class="preview-list field-full"></div>' + field('linkLabel', 'Optional link label', item.linkLabel) + field('linkUrl', 'Optional link URL', item.linkUrl, { type: 'url' }) + field('order', 'Section order', item.order || 0, { type: 'number' }) + switchField('visible', 'Show section', 'Display this section on the public site.', item.visible !== false);
    }
    if (type === 'socialLinks') return field('label', 'Social link label', item.label, { required: true }) + field('url', 'URL', item.url, { type: 'url', required: true }) + field('order', 'Footer order', item.order || 0, { type: 'number' }) + switchField('visible', 'Show link', 'Display this link in the footer.', item.visible !== false);
    if (type === 'siteLinks') return field('label', 'Link label', item.label, { required: true }) + field('url', 'URL or section anchor', item.url, { required: true, placeholder: '#work or https://…' }) + field('placement', 'Placement', item.placement || 'footer', { type: 'select', choices: [['navigation', 'Navigation'], ['footer', 'Footer']] }) + field('order', 'Link order', item.order || 0, { type: 'number' }) + switchField('visible', 'Show link', 'Display this link in its selected location.', item.visible !== false);
    return '';
  }
  async function openEditor(type, item) {
    var isEdit = Boolean(item);
    var singular = labels[type] ? labels[type].replace(/s$/, '') : type;
    tempUrls.forEach(function (url) { URL.revokeObjectURL(url); }); tempUrls = [];
    var mediaList = (await service.list('media')).filter(m=>String(m.type||'').startsWith('image/'));
    if(opsBackend())try{var tags=await opsQuery('career_media_tags');mediaList=mediaList.map(m=>Object.assign({},m,{tags:(tags.find(t=>t.asset_id===m.id)||{}).tags||''}));}catch(_){}
    var keywords=(item?[item.title,item.category,...(item.technologies||[])].join(' '):'').toLowerCase().split(/[^a-z0-9]+/).filter(x=>x.length>2);
    const score=m=>keywords.filter(k=>(m.name+' '+(m.tags||'')).toLowerCase().includes(k)).length;
    mediaList.sort((a,b)=>score(b)-score(a));
    var categories = await service.list('skillCategories');
    dialogContent.innerHTML = '<div class="dialog-content"><div class="dialog-heading"><p class="page-eyebrow">' + (isEdit ? 'Update content' : 'Create content') + '</p><h2 id="dialog-title">' + (isEdit ? 'Edit ' : 'Add ') + escapeHtml(singular) + '</h2><p>Changes remain private until the draft is published.</p></div><div class="dialog-body"><form id="editor-form" data-type="' + type + '" data-id="' + escapeHtml(item ? item.id : '') + '"><div class="form-grid">' + editorFields(type, item, { media: mediaList, categories: categories }) + '</div><div class="form-actions"><button type="button" class="button button-light" data-action="close-dialog">Cancel</button><button type="submit" class="button button-primary">' + (isEdit ? 'Save changes' : 'Create ' + escapeHtml(singular.toLowerCase())) + '</button></div></form></div></div>';
    bindFilePreviews(type);
    dialogContent.querySelectorAll('.media-picker-search').forEach(input=>input.oninput=()=>input.parentElement.querySelectorAll('.media-picker-item:not(.media-picker-none)').forEach(label=>label.hidden=!label.textContent.toLowerCase().includes(input.value.trim().toLowerCase())&&!label.querySelector('input').checked));
    dialog.showModal();
  }
  function bindFilePreviews(type) {
    var coverInput = dialogContent.querySelector('[name="coverFile"]');
    var shotsInput = dialogContent.querySelector('[name="screenshots"]');
    var previewList = dialogContent.querySelector('#file-preview-list');
    function previewFiles(files) {
      if (!previewList) return;
      Array.from(files).forEach(function (file) {
        if (!file.type.startsWith('image/')) return;
        var url = URL.createObjectURL(file); tempUrls.push(url);
        var fig = document.createElement('figure'); fig.className = 'upload-preview';
        var image = document.createElement('img'); image.src = url; image.alt = file.name;
        var caption = document.createElement('figcaption'); caption.textContent = file.name;
        fig.append(image, caption); previewList.appendChild(fig);
      });
    }
    if (coverInput) coverInput.addEventListener('change', function () { previewFiles(coverInput.files); });
    if (shotsInput) shotsInput.addEventListener('change', function () { previewFiles(shotsInput.files); });
    var credentialInput = dialogContent.querySelector('[name="credentialUpload"]');
    if (credentialInput) credentialInput.addEventListener('change', function () {
      var help = dialogContent.querySelector('#credential-preview'); var file = credentialInput.files[0];
      if (!file) { help.textContent = ''; return; }
      var url = URL.createObjectURL(file); tempUrls.push(url);
      help.innerHTML = file.type.startsWith('image/') ? 'Selected for local preview: ' + escapeHtml(file.name) + '<img class="credential-preview-image" src="' + escapeHtml(url) + '" alt="Certificate preview">' : 'Selected PDF: <a class="text-link" href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">Open certificate preview</a>';
    });
    var sectionImage = dialogContent.querySelector('[name="imageFile"]');
    if (sectionImage) sectionImage.addEventListener('change', function () { previewFiles(sectionImage.files); });
  }
  function fieldValue(data, name) { return String(data.get(name) || '').trim(); }
  function splitList(value) { return value.split(',').map(function (entry) { return entry.trim(); }).filter(Boolean); }
  function validOptionalUrls(form) {
    var bad = Array.from(form.querySelectorAll('input[type="url"]')).find(function (input) { return input.value && !/^https:\/\//i.test(input.value); });
    if (bad) { bad.setCustomValidity('Use a secure HTTPS URL.'); bad.reportValidity(); bad.addEventListener('input', function clearValidity() { bad.setCustomValidity(''); bad.removeEventListener('input', clearValidity); }); return false; }
    return true;
  }

  async function handleEditorSubmit(form) {
    if (!validOptionalUrls(form) || !form.reportValidity()) return;
    var type = form.dataset.type; var id = form.dataset.id; var data = new FormData(form); var record = {};
    Array.from(data.entries()).forEach(function (entry) { if (typeof entry[1] === 'string') record[entry[0]] = entry[1].trim(); });
    var mediaItems = await service.list('media');
    if (type === 'projects') {
      record.technologies = splitList(record.technologies || ''); record.features = String(record.features || '').split(/\n+/).map(function (value) { return value.trim(); }).filter(Boolean); record.status = record.status || 'draft';
      var previous = id ? await service.get(type, id) : null;
      var coverFile = form.querySelector('[name="coverFile"]').files[0];
      var pickedCover = record.mediaCoverId ? mediaItems.find(function (m) { return m.id === record.mediaCoverId; }) : null;
      delete record.mediaCoverId;
      if (coverFile) record.cover = { name: coverFile.name, url: URL.createObjectURL(coverFile), type: coverFile.type, isTemporary: true };
      else if (pickedCover) record.cover = { mediaId: pickedCover.id, name: pickedCover.name, url: pickedCover.url, type: pickedCover.type, isTemporary: pickedCover.isTemporary !== false };
      else if (previous) record.cover = previous.cover;
      var visibleShotIndices = new Set(Array.from(form.querySelectorAll('.existing-screenshots [data-shot-index]')).filter(function (figure) { return !figure.hidden; }).map(function (figure) { return Number(figure.dataset.shotIndex); }));
      var screenshots = previous ? (previous.screenshots || []).filter(function (shot, index) { return visibleShotIndices.has(index); }) : [];
      var pickedShotIds = data.getAll('mediaShotIds').map(String).filter(Boolean);
      delete record.mediaShotIds;
      pickedShotIds.forEach(function (mediaId) {
        var asset = mediaItems.find(function (m) { return m.id === mediaId; });
        if (asset && !screenshots.some(function (s) { return s.mediaId === asset.id; })) {
          screenshots.push({ id: makeId('shot'), mediaId: asset.id, name: asset.name, url: asset.url, type: asset.type, isTemporary: asset.isTemporary !== false });
        }
      });
      Array.from(form.querySelector('[name="screenshots"]').files).forEach(function (file) { screenshots.push({ id: makeId('shot'), name: file.name, url: URL.createObjectURL(file), type: file.type, isTemporary: true }); });
      record.screenshots = screenshots;
    }
    if (type === 'certifications') {
      var credential = form.querySelector('[name="credentialUpload"]').files[0];
      var pickedCert = record.mediaCredentialId ? mediaItems.find(function (m) { return m.id === record.mediaCredentialId; }) : null;
      delete record.mediaCredentialId;
      var previousCertificate = id ? await service.get(type, id) : null;
      if (credential) { record.credentialFile = credential.name; record.credentialAsset = { name: credential.name, type: credential.type, url: URL.createObjectURL(credential), isTemporary: true }; }
      else if (pickedCert) { record.credentialFile = pickedCert.name; record.credentialAsset = { mediaId: pickedCert.id, name: pickedCert.name, type: pickedCert.type, url: pickedCert.url, isTemporary: pickedCert.isTemporary !== false }; }
      else if (previousCertificate && previousCertificate.credentialAsset) { record.credentialFile = previousCertificate.credentialFile; record.credentialAsset = previousCertificate.credentialAsset; }
    }
    if (type === 'customSections') {
      var previousSection = id ? await service.get(type, id) : null;
      var imageFile = form.querySelector('[name="imageFile"]').files[0];
      var pickedSectionImg = record.mediaImageId ? mediaItems.find(function (m) { return m.id === record.mediaImageId; }) : null;
      delete record.mediaImageId;
      if (imageFile) record.image = { name: imageFile.name, type: imageFile.type, url: URL.createObjectURL(imageFile), alt: fieldValue(data, 'imageAlt'), isTemporary: true };
      else if (pickedSectionImg) record.image = { mediaId: pickedSectionImg.id, name: pickedSectionImg.name, type: pickedSectionImg.type, url: pickedSectionImg.url, alt: fieldValue(data, 'imageAlt'), isTemporary: pickedSectionImg.isTemporary !== false };
      else if (previousSection && previousSection.image) record.image = Object.assign({}, previousSection.image, { alt: fieldValue(data, 'imageAlt') });
    }
    if (type === 'experience') record.current = data.has('current');
    if (['customSections', 'socialLinks', 'siteLinks'].indexOf(type) >= 0) record.visible = data.has('visible');
    if (type === 'profiles') { record.featuredProjectCount = Math.max(0, Number(record.featuredProjectCount) || 0); record.slug = String(record.slug || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, ''); if (!record.slug) throw new Error('Enter a URL-safe profile slug.'); var sameSlug = (await service.list('profiles')).some(function (profile) { return profile.slug === record.slug && profile.id !== id; }); if (sameSlug) throw new Error('Each profile needs a unique URL slug.'); }
    if (['profiles', 'customSections', 'socialLinks', 'siteLinks'].indexOf(type) >= 0 && !id) record.order = (await service.list(type)).length;
    if (id) await service.update(type, id, record);
    else {
      var created = await service.create(type, record);
      if (type === 'skills' || type === 'profiles') { var profilesForLinks = type === 'profiles' ? [created] : await service.list('profiles'); var skillsForLinks = type === 'skills' ? [created] : await service.list('skills'); var skillRelations = await service.list('profileSkills'); await Promise.all(profilesForLinks.map(function (profile) { var firstOrder = skillRelations.filter(function (item) { return item.profileId === profile.id; }).length; return Promise.all(skillsForLinks.map(function (skill, index) { return service.create('profileSkills', { profileId: profile.id, skillId: skill.id, order: firstOrder + index, visible: true }); })); })); }
    }
    dialog.close(); await renderPage(currentPage); toast((id ? 'Changes saved for ' : 'Added ') + getTitle(record, type) + '. Saved to the current draft.');
  }

  function openConfirm(title, text, onConfirm, confirmLabel, danger) {
    tempUrls.forEach(function (url) { URL.revokeObjectURL(url); }); tempUrls = [];
    dialogContent.innerHTML = '<div class="confirm-copy"><p class="page-eyebrow">Please confirm</p><h2 id="dialog-title">' + escapeHtml(title) + '</h2><p>' + escapeHtml(text) + '</p><div class="confirm-actions"><button type="button" class="button button-light" data-action="close-dialog">Cancel</button><button type="button" class="button ' + (danger === false ? 'button-primary' : 'button-danger') + '" id="confirm-destructive">' + escapeHtml(confirmLabel || 'Delete permanently from this session') + '</button></div></div>';
    dialog.showModal();
    document.getElementById('confirm-destructive').addEventListener('click', async function () { await onConfirm(); dialog.close(); await renderPage(currentPage); toast('Action completed.'); });
  }

  async function openPreview(id) {
    var item = await service.get('projects', id); if (!item) return;
    var cover = item.cover && item.cover.url ? '<img src="' + escapeHtml(item.cover.url) + '" alt="Project cover preview">' : escapeHtml(item.title.slice(0, 1));
    var links = (safeHref(item.github) ? '<a href="' + escapeHtml(safeHref(item.github)) + '" target="_blank" rel="noopener noreferrer">GitHub repository ↗</a>' : '') + (safeHref(item.demo) ? '<a href="' + escapeHtml(safeHref(item.demo)) + '" target="_blank" rel="noopener noreferrer">Live demo ↗</a>' : '');
    var blocks = [['Problem', item.problem], ['Solution', item.solution], ['Implementation', item.implementation]].filter(function (entry) { return entry[1]; }).map(function (entry) { return '<div class="preview-detail-block"><h4>' + entry[0] + '</h4><p>' + escapeHtml(entry[1]) + '</p></div>'; }).join('');
    var features = (item.features || []).filter(Boolean);
    var featuresHtml = features.length ? '<div class="preview-detail-block"><h4>Technical contributions</h4><ul>' + features.map(function (f) { return '<li>' + escapeHtml(f) + '</li>'; }).join('') + '</ul></div>' : '';
    var shots = (item.screenshots || []).filter(function (s) { return s && s.url; });
    var shotsHtml = shots.length ? '<div class="preview-detail-block"><h4>Screenshots</h4><div class="preview-shots-grid">' + shots.map(function (s) { return '<figure><img src="' + escapeHtml(s.url) + '" alt="' + escapeHtml(s.name || item.title) + '"><figcaption>' + escapeHtml(s.name || '') + '</figcaption></figure>'; }).join('') + '</div></div>' : '';
    dialogContent.innerHTML = '<div class="dialog-content"><div class="dialog-heading"><p class="page-eyebrow">Portfolio preview</p><h2 id="dialog-title">Preview project</h2><p>Full project data preview. Changes are local to this session.</p></div><div class="dialog-body"><article class="preview-project"><div class="preview-cover">' + cover + '</div><div class="preview-project-copy"><div class="preview-badges"><span class="status status-' + (item.status === 'draft' ? 'draft' : 'published') + '">' + escapeHtml(item.status || 'published') + '</span>' + (item.award ? '<span class="status status-current">' + escapeHtml(item.award) + '</span>' : '') + '</div><p class="page-eyebrow" style="margin-top:10px">' + escapeHtml(item.category) + '</p><h3>' + escapeHtml(item.title) + '</h3><p>' + escapeHtml(item.description) + '</p>' + (item.details ? '<p>' + escapeHtml(item.details) + '</p>' : '') + blocks + featuresHtml + shotsHtml + '<div class="tech-stack">' + (item.technologies || []).map(function (tech) { return '<span>' + escapeHtml(tech) + '</span>'; }).join('') + '</div><div class="preview-links">' + links + '</div></div></article><div class="form-actions"><button type="button" class="button button-light" data-action="close-dialog">Close preview</button>' + (item.status === 'draft' ? '<button class="button button-primary" type="button" data-action="publish-preview" data-id="' + escapeHtml(item.id) + '">Mark as published</button>' : '<button class="button button-light" type="button" data-action="draft-preview" data-id="' + escapeHtml(item.id) + '">Move to draft</button>') + '</div></div></div>';
    dialog.showModal();
  }

  async function renderProfile() {
    var profile = await service.getSingleton('profile');
    return pageHeading('About & Profile', 'Manage the identity and contact information shown across your website.') + '<form class="card form-card" id="profile-form"><div class="form-grid">' + field('title', 'Identity line', profile.title, { required: true, help: 'Describe yourself accurately, for example “Data Science student”.' }) + field('location', 'Location', profile.location) + field('intro', 'Short introduction', profile.intro, { type: 'textarea', full: true }) + field('biography', 'Biography', profile.biography, { type: 'textarea', full: true }) + field('studyLabel', 'Study note label', profile.studyLabel) + field('locationLabel', 'Location note label', profile.locationLabel) + field('courseworkLabel', 'Coursework note label', profile.courseworkLabel) + field('email', 'Email address', profile.email, { type: 'email', required: true }) + field('phone', 'Phone number', profile.phone) + field('github', 'GitHub profile', profile.github, { type: 'url' }) + field('linkedin', 'LinkedIn profile', profile.linkedin, { type: 'url' }) + '</div><div class="form-actions"><button class="button button-primary" type="submit">Save profile</button></div></form><div class="notice-card" style="margin-top:14px"><div><strong>Temporary editing mode</strong><p>These values are stored only in the current browser session and do not update the public portfolio.</p></div></div>';
  }

  async function renderHomepage() {
    var settings = await service.getSingleton('homepage'); var footerSettings = await service.getSingleton('footer');
    var visibility = '<section class="card"><div class="card-header"><div><h2>Homepage sections</h2><p>Choose which sections should be visible.</p></div></div><div class="visibility-list">' + Object.keys(settings.visibility).map(function (section) { return '<label class="visibility-row"><span>' + escapeHtml(labels[section] || section.charAt(0).toUpperCase() + section.slice(1)) + '</span><span class="switch"><input type="checkbox" name="visible_' + section + '" ' + (settings.visibility[section] ? 'checked' : '') + '><span></span></span></label>'; }).join('') + '</div></section>';
    var profileOptions = await service.list('profiles');
    var customSections = await service.list('customSections');
    var sectionOrder = (settings.sectionOrder || ['work', 'about', 'skills', 'certifications', 'education', 'experience', 'achievements']).slice();
    customSections.forEach(function (item) { var key = 'custom:' + item.id; if (sectionOrder.indexOf(key) < 0) sectionOrder.push(key); });
    var sectionRows = sectionOrder.map(function (key, index) { var custom = key.indexOf('custom:') === 0; var section = custom ? customSections.find(function (item) { return item.id === key.slice(7); }) : null; return '<div class="section-order-row" draggable="true" data-section-order="' + escapeHtml(key) + '"><span class="drag-handle" aria-hidden="true">⠿</span><strong>' + escapeHtml(section ? section.title : labels[key] || key) + '</strong><small>' + (custom ? 'Custom section' : 'Built-in section') + '</small><button type="button" class="icon-button" data-section-move="-1" data-section-key="' + escapeHtml(key) + '" aria-label="Move section earlier" ' + (index === 0 ? 'disabled' : '') + '>↑</button><button type="button" class="icon-button" data-section-move="1" data-section-key="' + escapeHtml(key) + '" aria-label="Move section later" ' + (index === sectionOrder.length - 1 ? 'disabled' : '') + '>↓</button></div>'; }).join('');
    var textLabels = { workEyebrow: 'Projects label', workTitle: 'Projects heading', workIntro: 'Projects introduction', aboutEyebrow: 'About label', aboutTitle: 'About heading', skillsEyebrow: 'Skills label', skillsTitle: 'Skills heading', skillsIntro: 'Skills introduction', certificationsEyebrow: 'Certifications label', certificationsTitle: 'Certifications heading', educationEyebrow: 'Education label', educationTitle: 'Education heading', experienceEyebrow: 'Experience label', experienceTitle: 'Experience heading', achievementsEyebrow: 'Achievements label', achievementsTitle: 'Achievements heading', contactEyebrow: 'Contact label', contactTitle: 'Contact heading' };
    var sectionTextFields = Object.keys(textLabels).map(function (key) { var isLong = /Intro|Title/.test(key); return field('section_' + key, textLabels[key], (settings.sectionText || {})[key], { type: isLong ? 'textarea' : 'text', full: isLong }); }).join('');
    var workflow = settings.workflow || { stages: [], captions: [] };
    var workflowFields = field('workflowKicker', 'Workflow diagram label', workflow.kicker) + field('workflowTitle', 'Workflow diagram title', workflow.title, { full: true }) + field('workflowFootnote', 'Workflow diagram footnote', workflow.footnote, { full: true });
    for (var w = 0; w < 4; w += 1) workflowFields += field('workflowStage' + w, 'Workflow stage ' + (w + 1), (workflow.stages || [])[w], {}) + field('workflowCaption' + w, 'Stage ' + (w + 1) + ' explanation', (workflow.captions || [])[w], { type: 'textarea', full: true });
    return pageHeading('Homepage Settings', 'Set the default profile and edit that profile’s hero headline and introduction. Other profiles keep their own copy.') + '<div class="settings-grid"><form class="card form-card" id="homepage-form"><div class="form-grid">' + field('heading', 'Default profile headline', settings.heading, { required: true, full: true }) + field('description', 'Default profile introduction', settings.description, { type: 'textarea', full: true }) + field('heroFocus', 'Default profile focus line', settings.heroFocus, { full: true }) + field('heroProof', 'Hero focus tags (separate with commas)', settings.heroProof, { full: true }) + field('ctaPrimaryLabel', 'Primary button label', settings.ctaPrimaryLabel) + field('ctaPrimaryUrl', 'Primary button destination', settings.ctaPrimaryUrl) + field('ctaSecondaryLabel', 'Secondary button label', settings.ctaSecondaryLabel) + field('ctaSecondaryUrl', 'Secondary button destination', settings.ctaSecondaryUrl) + field('activeProfileId', 'Default portfolio profile', settings.activeProfileId, { type: 'select', choices: profileOptions.map(function (item) { return [item.id, item.name]; }) }) + field('featuredProjectCount', 'Default featured project count', settings.featuredProjectCount || 3, { type: 'number', required: true }) + field('footerCopyright', 'Footer copyright text', footerSettings.copyright, { full: true }) + '<div class="field field-full"><h2>Workflow diagram</h2></div>' + workflowFields + '<div class="field field-full"><h2>Section copy</h2></div>' + sectionTextFields + '</div><div class="form-actions"><button class="button button-primary" type="submit">Save homepage settings</button></div></form>' + visibility + '</div><section class="card section-order-editor"><div class="card-header"><div><h2>Section order</h2><p>Drag a section or use the arrow controls. Changes apply to the preview.</p></div></div>' + sectionRows + '<button class="button button-light button-compact" data-page-link="customSections">Manage custom sections</button></section><div class="notice-card" style="margin-top:14px"><div><strong>Preview before publishing</strong><p>Changes here remain in memory. Public site publishing requires a connected backend.</p></div></div>';
  }

  async function renderPresentations() {
    var profiles = await service.list('profiles'); var projects = await service.list('projects');
    var selectedId = currentPreviewProfileId || (await service.getSingleton('homepage')).activeProfileId || (profiles[0] || {}).id;
    var selected = profiles.find(function (item) { return item.id === selectedId; }) || profiles[0];
    if (!selected) return pageHeading('Project Presentation', 'Create a profile before assigning projects.') + '<section class="card table-empty"><h3>No profiles yet</h3><p>Add a portfolio profile to start creating role-specific project presentations.</p><button class="button button-primary" data-action="add" data-type="profiles">Add profile</button></section>';
    currentPreviewProfileId = selected.id;
    var assignments = await service.list('profileProjects');
    var rows = projects.slice().sort((a,b)=>{
      var x=assignments.find(i=>i.profileId===selected.id&&i.projectId===a.id);
      var y=assignments.find(i=>i.profileId===selected.id&&i.projectId===b.id);
      return (x?x.order:100000)-(y?y.order:100000);
    }).map(function (project) {
      var assignment = assignments.find(function (item) { return item.profileId === selected.id && item.projectId === project.id; });
      var value = !assignment ? 'unassigned' : assignment.visible === false ? 'hidden' : assignment.presentation;
      var includeChoices = profiles.map(function (profile) { var relation = assignments.find(function (item) { return item.profileId === profile.id && item.projectId === project.id; }); return '<label class="profile-assignment-check"><input type="checkbox" data-profile-assignment="' + escapeHtml(profile.id) + '|' + escapeHtml(project.id) + '" ' + (relation && relation.visible !== false ? 'checked' : '') + '><span>' + escapeHtml(profile.name) + '</span></label>'; }).join('');
      return '<article class="presentation-row" draggable="true" data-project-id="' + escapeHtml(project.id) + '"><span class="drag-handle" aria-hidden="true">⠿</span><div class="presentation-project"><strong>' + escapeHtml(project.title) + '</strong><small>' + escapeHtml(project.category) + '</small></div><fieldset class="profile-assignment-choices"><legend>Show in profiles</legend>' + includeChoices + '</fieldset><label class="presentation-choice">' + escapeHtml(selected.name) + ' presentation<select data-presentation="' + escapeHtml(project.id) + '"><option value="featured" ' + (value === 'featured' ? 'selected' : '') + '>Featured</option><option value="extra" ' + (value === 'extra' ? 'selected' : '') + '>Extra project</option><option value="hidden" ' + (value === 'hidden' ? 'selected' : '') + '>Hidden for profile</option><option value="unassigned" ' + (value === 'unassigned' ? 'selected' : '') + '>Not assigned</option></select></label></article>';
    }).join('');
    return pageHeading('Project Presentation', 'Assign each central project to any combination of profiles, then set the selected profile’s presentation and order.') + '<section class="card form-card presentation-toolbar"><label for="presentation-profile">Ordering and presentation profile</label><select id="presentation-profile">' + profiles.map(function (item) { return '<option value="' + escapeHtml(item.id) + '" ' + (item.id === selected.id ? 'selected' : '') + '>' + escapeHtml(item.name) + '</option>'; }).join('') + '</select><button class="button button-light" data-page-link="profiles">Manage profiles</button></section><section class="card presentation-list" aria-label="Project profile assignments">' + (rows || '<p>No projects yet.</p>') + '</section><p class="field-help">Select any number of profile checkboxes for a project. Change the profile above to manage its Featured or Extra setting and drag order. A project is stored only once.</p>';
  }

  async function renderSkillPresentations() {
    var profiles = await service.list('profiles'); var skills = await service.list('skills'); var relations = await service.list('profileSkills'); var categories = await service.list('skillCategories');
    var selectedId = currentSkillsProfileId || (await service.getSingleton('homepage')).activeProfileId || (profiles[0] || {}).id;
    var selected = profiles.find(function (item) { return item.id === selectedId; }) || profiles[0];
    if (!selected) return pageHeading('Skills by Profile', 'Create a portfolio profile before adjusting its skill emphasis.') + '<section class="card table-empty"><h3>No profiles yet</h3><button class="button button-primary" data-page-link="profiles">Manage profiles</button></section>';
    currentSkillsProfileId = selected.id;
    var ordered = skills.map(function (skill) { var relation = relations.find(function (item) { return item.profileId === selected.id && item.skillId === skill.id; }); return { skill: skill, relation: relation }; }).sort(function (a,b) { return (a.relation ? a.relation.order : 100000) - (b.relation ? b.relation.order : 100000) || a.skill.name.localeCompare(b.skill.name); });
    var profileCatOrder = [];
    ordered.forEach(function (entry) { var cat = entry.skill.category || 'Other'; if (profileCatOrder.indexOf(cat) < 0) profileCatOrder.push(cat); });
    categories.forEach(function (c) { if (profileCatOrder.indexOf(c.name) < 0) profileCatOrder.push(c.name); });
    var catBar = '<section class="card skill-categories-card"><div class="card-header"><div><h2>Category display order for ' + escapeHtml(selected.name) + '</h2><p>Reordering a category groups and moves all its skills together in this profile.</p></div></div><div class="skill-cat-list">' + profileCatOrder.map(function (catName, idx) {
      var catSkills = ordered.filter(function (e) { return (e.skill.category || 'Other') === catName; });
      return '<div class="skill-cat-row"><div><strong>' + escapeHtml(catName) + '</strong><small>' + catSkills.length + (catSkills.length === 1 ? ' skill' : ' skills') + '</small></div><div class="table-actions"><button type="button" class="icon-button" data-profile-cat-move="-1" data-cat-name="' + escapeHtml(catName) + '" aria-label="Move category up" ' + (idx === 0 ? 'disabled' : '') + '>↑</button><button type="button" class="icon-button" data-profile-cat-move="1" data-cat-name="' + escapeHtml(catName) + '" aria-label="Move category down" ' + (idx === profileCatOrder.length - 1 ? 'disabled' : '') + '>↓</button></div></div>';
    }).join('') + '</div></section>';
    var rows = ordered.map(function (entry, index) { var relation = entry.relation; return '<article class="skill-profile-row"><label class="skill-profile-name"><input type="checkbox" data-skill-visible="' + escapeHtml(entry.skill.id) + '" ' + (relation && relation.visible !== false ? 'checked' : '') + '><span><strong>' + escapeHtml(entry.skill.name) + '</strong><small>' + escapeHtml(entry.skill.category) + '</small></span></label><div class="skill-order-actions"><button type="button" class="icon-button" data-skill-move="-1" data-skill-id="' + escapeHtml(entry.skill.id) + '" aria-label="Move skill up" ' + (index === 0 || !relation ? 'disabled' : '') + '>↑</button><button type="button" class="icon-button" data-skill-move="1" data-skill-id="' + escapeHtml(entry.skill.id) + '" aria-label="Move skill down" ' + (index === ordered.length - 1 || !relation ? 'disabled' : '') + '>↓</button><label class="skill-order-field">Position<input type="number" min="1" step="1" value="' + (relation ? Number(relation.order || 0) + 1 : index + 1) + '" data-skill-order="' + escapeHtml(entry.skill.id) + '" ' + (!relation ? 'disabled' : '') + '></label></div></article>'; }).join('');
    return pageHeading('Skills by Profile', 'Skills stay in one central list. Choose visibility and display order independently for each portfolio profile.') + '<section class="card form-card presentation-toolbar"><label for="skills-profile">Selected profile</label><select id="skills-profile">' + profiles.map(function (item) { return '<option value="' + escapeHtml(item.id) + '" ' + (item.id === selected.id ? 'selected' : '') + '>' + escapeHtml(item.name) + '</option>'; }).join('') + '</select><button class="button button-light" data-page-link="skills">Manage skill records &amp; categories</button></section>' + catBar + '<section class="card skill-profile-list" aria-label="Profile skill visibility and order">' + (rows || '<p>No skills yet.</p>') + '</section>';
  }

  async function renderMedia() {
    var items = (await service.list('media')).filter(item=>String(item.type||'').startsWith('image/'));
    var cards = items.length ? '<div class="media-grid">' + items.map(function (item) { var badge = item.isTemporary !== false ? '<span class="status status-draft" style="margin-top:4px">Temporary session upload</span>' : '<span class="status status-published" style="margin-top:4px">Persistent asset</span>'; return '<article class="card media-card"><div class="media-image"><img src="' + escapeHtml(item.url) + '" alt="' + escapeHtml(item.name) + '"></div><div class="media-meta"><strong title="' + escapeHtml(item.name) + '">' + escapeHtml(item.name) + '</strong><small>' + item.width + ' × ' + item.height + ' pixels, ' + niceBytes(item.size) + '</small>' + badge + '<div class="media-actions"><label>Replace<input type="file" class="replace-media-input" data-id="' + escapeHtml(item.id) + '" accept="image/*" hidden></label><button type="button" data-action="delete-media" data-id="' + escapeHtml(item.id) + '">Delete</button></div></div></article>'; }).join('') + '</div>' : '<section class="card table-empty"><span class="empty-icon">▧</span><h3>Your library is ready for images</h3><p>Add project covers, screenshots, and other portfolio images. Previews and dimensions are available in this session only.</p><label class="button button-primary">Upload images<input type="file" class="media-upload-input" accept="image/*" multiple hidden></label></section>';
    var toolbar = items.length ? '<div class="module-toolbar"><label class="search-field"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.7"/><path d="m16 16 4.5 4.5"/></svg><input type="search" id="media-search" placeholder="Search your images" aria-label="Search your images"></label><span class="muted">' + items.length + (items.length === 1 ? ' image' : ' images') + ' in this session</span></div>' : '';
    return pageHeading('Media Library', 'Upload, preview, replace, and organize portfolio images.', items.length ? '<label class="button button-primary">Upload images<input type="file" class="media-upload-input" accept="image/*" multiple hidden></label>' : '') + toolbar + cards + '<p class="field-help" style="margin-top:12px">Connected uploads are stored in the private media library. Only media linked in a published revision becomes public.</p>';
  }

  async function renderResume() {
    var resume = await service.getSingleton('resume') || {};
    var profiles = await service.list('profiles');
    var roleMap = resume.roles || {};
    var media = await service.list('media');
    return pageHeading('CV Manager', 'One PDF per career page. Your original résumé link stays unchanged.') +
      '<section class="card"><div class="card-header"><div><h2>Career-specific résumés</h2><p>Upload your approved PDF, preview it, then publish the draft.</p></div><a class="button button-light" href="../resume.pdf" target="_blank" rel="noopener">General CV</a></div><div class="role-cv-grid">' +
      profiles.map(function(profile) {
        var current = roleMap[profile.slug] || {};
        var asset = media.find(function(item){return item.id===current.assetId;});
        var previewUrl = current.localUrl || (asset && asset.url) || '';
        return '<article class="role-cv-tile"><span class="resume-file-icon">PDF</span><h3>' + escapeHtml(profile.name) + '</h3><p>' + escapeHtml(current.fileName || 'No dedicated CV yet') + '</p>' +
          (previewUrl ? '<a class="button button-light button-compact" href="' + escapeHtml(previewUrl) + '" target="_blank" rel="noopener">Preview PDF</a>' : '') +
          '<label class="field"><span>Choose replacement PDF</span><input type="file" class="role-cv-input" data-role-profile="' + escapeHtml(profile.id) + '" accept=".pdf,application/pdf"></label><small>Private draft until you publish. Maximum 5 MB.</small></article>';
      }).join('') + '</div></section>';
  }

  function workflowChip(label, kind) { return '<span class="workflow-chip workflow-chip-' + kind + '"><i aria-hidden="true"></i>' + label + '</span>'; }
  async function refreshWorkflowControls() {
    var state = await service.workflowStatus(); var status = document.getElementById('workflow-status'); if (!status) return;
    status.innerHTML = workflowChip('Published version safe', 'published') + (state.draft ? workflowChip('Draft ready', 'draft') : '') + (state.unsaved ? workflowChip('Unsaved changes', 'unsaved') : '<span class="workflow-saved">All changes saved</span>');
    var save = document.querySelector('[data-workflow="save"]'); var discard = document.querySelector('[data-workflow="discard"]'); var publish = document.querySelector('[data-workflow="publish"]');
    if (save) save.disabled = !state.unsaved; if (discard) discard.disabled = state.canDiscard === false || (!state.draft && !state.changed); if (publish) publish.disabled = !state.changed;
  }

  async function renderPreview() {
    var profiles = await service.list('profiles'); var selectedId = currentPreviewProfileId || (await service.getSingleton('homepage')).activeProfileId;
    return pageHeading('Website Preview', 'Review draft or published content in your actual portfolio frontend.') +
      '<section class="preview-toolbar card"><div><strong>Portfolio site preview</strong><p>The preview loads the real website and applies the selected content snapshot for this session.</p></div><div class="preview-toolbar-controls"><label class="preview-profile">Profile<select id="preview-profile">' + profiles.map(function (item) { return '<option value="' + escapeHtml(item.id) + '" ' + (item.id === selectedId ? 'selected' : '') + '>' + escapeHtml(item.name) + '</option>'; }).join('') + '</select></label><div class="preview-source" role="group" aria-label="Preview content version"><button type="button" class="is-active" data-preview-source="draft" aria-pressed="true">Draft</button><button type="button" data-preview-source="published" aria-pressed="false">Published</button></div><div class="preview-devices" role="group" aria-label="Preview viewport"><button type="button" data-preview-device="desktop" class="is-active" aria-pressed="true">Desktop</button><button type="button" data-preview-device="tablet" aria-pressed="false">Tablet</button><button type="button" data-preview-device="mobile" aria-pressed="false">Mobile</button></div><button type="button" class="button button-light button-compact" data-preview-refresh>Refresh preview</button></div></section>' +
      '<div class="preview-notice" role="note"><strong>Local preview only</strong><span>This uses the portfolio’s real HTML and stylesheet. Saving or publishing here does not update GitHub Pages.</span></div>' +
      '<div class="site-preview-stage"><div class="site-preview-frame-wrap"><iframe id="website-preview-frame" title="Actual portfolio website preview" src="../?portfolio-preview=1" loading="eager"></iframe></div></div>' +
      '<p class="preview-footnote">Draft previews include unpublished records. The Published view shows the last locally published snapshot. Uploaded files work only while this browser session remains open.</p>';
  }

  function applyWebsiteSnapshot(snapshot, source) {
    var frame = document.getElementById('website-preview-frame'); if (!frame || !frame.contentDocument) return;
    var previewSnapshot = clone(snapshot);
    if (previewSnapshot && previewSnapshot.singletons && previewSnapshot.singletons.resume && previewSnapshot.singletons.resume.url === '../resume.pdf') {
      previewSnapshot.singletons.resume.url = 'resume.pdf';
    }
    if (frame.contentWindow && typeof frame.contentWindow.renderPortfolioSnapshot === 'function') { frame.contentWindow.renderPortfolioSnapshot(previewSnapshot, source, currentPreviewProfileId || undefined); return; }
    var doc = frame.contentDocument; var win = frame.contentWindow; var collections = snapshot.collections; var singletons = snapshot.singletons; var home = singletons.homepage; var profile = singletons.profile;
    function text(selector, value, root) { var element = (root || doc).querySelector(selector); if (element && value != null) element.textContent = value; return element; }
    function setHref(element, href) { if (!element) return; if (href) element.setAttribute('href', href); else element.removeAttribute('href'); }
    var heading = text('.hero-copy h1', home.heading); if (heading) { var headingWords = String(home.heading || '').trim().split(/\s+/); heading.innerHTML = headingWords.length > 1 ? escapeHtml(headingWords.slice(0, -1).join(' ')) + ' <span>' + escapeHtml(headingWords[headingWords.length - 1]) + '</span>' : escapeHtml(home.heading); }
    text('.hero-description', home.description); text('.hero-location', profile.title + ' based in ' + profile.location);
    text('.hero-actions .button-primary', home.ctaPrimaryLabel); setHref(doc.querySelector('.hero-actions .button-primary'), safeHref(home.ctaPrimaryUrl));
    var secondary = doc.querySelector('.hero-actions .button-secondary'); text('.hero-actions .button-secondary', home.ctaSecondaryLabel || 'View résumé'); setHref(secondary, safeHref(home.ctaSecondaryUrl)); if (secondary) { secondary.target = '_blank'; secondary.rel = 'noopener noreferrer'; secondary.removeAttribute('download'); }
    text('#about .about-lead', profile.intro); var bio = doc.querySelector('#about .about-content > p:not(.about-lead)'); if (bio) bio.textContent = profile.biography;
    var aboutHeading = doc.querySelector('#about .about-heading h2'); if (aboutHeading) aboutHeading.textContent = 'Curious about how intelligence becomes useful.';
    var notes = doc.querySelector('.about-notes'); if (notes) { var noteValues = notes.querySelectorAll('div span:last-child'); if (noteValues[1]) noteValues[1].textContent = profile.location; if (noteValues[0]) noteValues[0].textContent = (collections.education[0] || {}).degree || 'Data Science'; if (noteValues[2]) noteValues[2].textContent = (collections.education[0] || {}).coursework || ''; }
    var contactLocation = doc.querySelector('.contact-location'); if (contactLocation) contactLocation.textContent = profile.location || '';
    text('#email-text', profile.email); text('#phone-text', profile.phone);
    var copyEmail = doc.querySelector('#copy-email-btn'); if (copyEmail) copyEmail.dataset.copy = profile.email;
    var copyPhone = doc.querySelector('#copy-phone-btn'); if (copyPhone) copyPhone.dataset.copy = profile.phone;
    var social = doc.querySelectorAll('.social-links a'); if (social[0]) setHref(social[0], safeHref(profile.linkedin)); if (social[1]) setHref(social[1], safeHref(profile.github));
    var certList = doc.querySelector('.cert-list'); if (certList) certList.innerHTML = collections.certifications.map(function (item) { var credential = safeHref(item.credentialUrl); var asset = item.credentialAsset; var assetView = asset && asset.type === 'application/pdf' ? '<a class="project-link" href="' + escapeHtml(asset.url) + '" target="_blank" rel="noopener noreferrer">Preview certificate PDF</a>' : asset && asset.type && asset.type.indexOf('image/') === 0 ? '<img src="' + escapeHtml(asset.url) + '" alt="' + escapeHtml(item.title) + ' certificate" style="display:block;max-width:min(100%,280px);max-height:160px;margin-top:10px;object-fit:contain">' : ''; return '<article class="cert-item"><div><h3>' + escapeHtml(item.title) + '</h3><p class="cert-meta">' + escapeHtml([item.issuer, item.date].filter(Boolean).join(', ')) + '</p>' + (item.description ? '<p class="cert-desc">' + escapeHtml(item.description) + '</p>' : '') + (credential ? '<a class="project-link" href="' + escapeHtml(credential) + '" target="_blank" rel="noopener noreferrer">View credential</a>' : '') + assetView + '</div></article>'; }).join('');
    var educationLayout = doc.querySelector('.education-layout'); var educationTemplate = doc.querySelector('.education-card'); if (educationLayout && educationTemplate) { educationTemplate.remove(); collections.education.forEach(function (education) { var card = educationTemplate.cloneNode(true); text('.education-degree', education.degree, card); text('.education-card h3', education.university, card); var schoolLine = card.querySelector('.education-card div > p:last-child'); if (schoolLine) schoolLine.textContent = education.location || profile.location; text('.education-date strong', education.graduationYear, card); var mark = card.querySelector('.education-mark'); if (mark) mark.textContent = String(education.university || 'AU').split(/\s+/).map(function (part) { return part[0]; }).join('').slice(0, 2).toUpperCase(); educationLayout.appendChild(card); }); }
    var resume = singletons.resume; if (resume) { var resumeLinks = doc.querySelectorAll('.hero-actions .button-secondary, .social-links a[download]'); resumeLinks.forEach(function (link) { setHref(link, safeHref(resume.url) || (String(resume.url || '').indexOf('blob:') === 0 ? resume.url : 'resume.pdf')); }); }
    var visibility = home.visibility || {}; [['work', '#work'], ['about', '#about'], ['certifications', '#certifications'], ['education', '#education'], ['contact', '#contact']].forEach(function (pair) { var section = doc.querySelector(pair[1]); if (section) section.hidden = visibility[pair[0]] === false; var nav = doc.querySelector('.nav-links a[href="' + pair[1] + '"]'); if (nav) nav.hidden = visibility[pair[0]] === false; });
    renderProjectsIntoSite(doc, collections.projects, home, source);
    if (doc.body) doc.body.dataset.adminPreview = source;
    if (win && win.scrollTo) win.scrollTo(0, 0);
  }

  function renderProjectsIntoSite(doc, projects, home, source) {
    var root = doc.querySelector('.work-section .shell'); if (!root) return;
    var header = root.querySelector('.section-heading'); var oldArticles = Array.from(root.querySelectorAll('.project')); var templates = { smartreco: root.querySelector('.project-smartreco') && root.querySelector('.project-smartreco').cloneNode(true), agentcare: root.querySelector('.project-agentcare') && root.querySelector('.project-agentcare').cloneNode(true), phishing: root.querySelector('.project-phishing') && root.querySelector('.project-phishing').cloneNode(true), standard: root.querySelector('.project-qazterion') && root.querySelector('.project-qazterion').cloneNode(true) };
    var visible = projects.slice().filter(function (project) { return source !== 'published' || project.status !== 'draft'; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    var featuredIds = home.featuredProjects || []; var featured = visible.find(function (item) { return featuredIds.indexOf(item.id) >= 0 || item.featured; }) || visible[0];
    var rest = visible.filter(function (item) { return !featured || item.id !== featured.id; });
    oldArticles.forEach(function (article) { article.remove(); });
    var featureArticle = featured ? makeProjectArticle(doc, featured, 'featured', templates) : null;
    var grid = doc.createElement('div'); grid.className = 'project-grid';
    rest.forEach(function (item) { grid.appendChild(makeProjectArticle(doc, item, item.id === 'agentcare' ? 'agentcare' : item.id === 'phishing' ? 'phishing' : 'standard', templates)); });
    if (header) { header.after(featureArticle || doc.createComment('No featured projects')); if (featureArticle) featureArticle.after(grid); else header.after(grid); }
  }

  function makeProjectArticle(doc, item, layout, templates) {
    var template = layout === 'featured' ? templates.smartreco : templates[layout]; if (!template) return doc.createElement('article');
    var article = template.cloneNode(true); article.removeAttribute('id'); article.dataset.projectId = item.id; article.setAttribute('aria-label', item.title + ' project');
    article.removeAttribute('data-reveal'); article.querySelectorAll('[data-reveal]').forEach(function (node) { node.removeAttribute('data-reveal'); });
    article.querySelectorAll('h3').forEach(function (node, index) { node.textContent = item.title; if (index === 0) node.id = 'preview-title-' + String(item.id).replace(/[^a-z0-9_-]/gi, '-'); });
    article.querySelectorAll('.project-deck').forEach(function (node) { node.textContent = item.description || ''; });
    article.querySelectorAll('.eyebrow').forEach(function (node) { if (node.closest('.project, article')) node.textContent = item.category || ''; });
    var award = article.querySelector('.award-pill'); if (award) { award.textContent = item.award || ''; award.hidden = !item.award; }
    var awardContext = article.querySelector('.award-context'); if (awardContext) { awardContext.textContent = item.award || ''; awardContext.hidden = !item.award; }
    var live = article.querySelector('.live-pill'); if (live) live.hidden = !item.demo;
    var points = article.querySelector('.project-points'); if (points) { var detail = (item.details || '').split(/\n+/).filter(Boolean); points.innerHTML = detail.map(function (line) { return '<li>' + escapeHtml(line) + '</li>'; }).join(''); }
    article.querySelectorAll('.tech-stack').forEach(function (stack) { stack.innerHTML = (item.technologies || []).map(function (technology) { return '<span>' + escapeHtml(technology) + '</span>'; }).join(''); });
    article.querySelectorAll('.project-footer').forEach(function (footer) { footer.querySelectorAll('a.project-link').forEach(function (link) { link.remove(); }); var links = doc.createElement('div'); links.className = 'project-links'; [[safeHref(item.github), 'Repository'], [safeHref(item.demo), 'Live demo']].forEach(function (entry) { if (!entry[0]) return; var link = doc.createElement('a'); link.className = 'project-link'; link.href = entry[0]; link.target = '_blank'; link.rel = 'noopener noreferrer'; link.textContent = entry[1]; links.appendChild(link); }); footer.appendChild(links); });
    var knownLayout = (layout === 'featured' && item.id === 'smartreco') || item.id === layout;
    var visual = article.querySelector('[class*="-visual"]');
    if (visual && item.cover && item.cover.url) { var image = doc.createElement('img'); image.src = item.cover.url; image.alt = item.title + ' cover image'; image.style.cssText = 'display:block;width:100%;height:100%;min-height:220px;max-height:430px;object-fit:cover;border-radius:inherit'; visual.replaceChildren(image); visual.style.minHeight = '220px'; }
    else if (visual && !knownLayout) { visual.replaceChildren(); visual.setAttribute('role', 'img'); visual.setAttribute('aria-label', item.title + ' project preview with its listed technologies'); visual.style.cssText += ';display:flex;min-height:220px;align-items:center;justify-content:center;flex-direction:column;gap:13px;padding:22px;text-align:center'; var visualTitle = doc.createElement('strong'); visualTitle.textContent = item.title; visualTitle.style.cssText = 'font:600 22px var(--font-display);color:var(--ink)'; var visualTech = doc.createElement('div'); visualTech.className = 'tech-stack'; visualTech.style.cssText = 'justify-content:center'; visualTech.innerHTML = (item.technologies || []).map(function (technology) { return '<span>' + escapeHtml(technology) + '</span>'; }).join(''); visual.append(visualTitle, visualTech); }
    if (item.screenshots && item.screenshots.length) { var gallery = doc.createElement('div'); gallery.className = 'admin-preview-gallery'; gallery.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:9px;padding:12px'; item.screenshots.forEach(function (shot) { var image = doc.createElement('img'); image.src = shot.url; image.alt = item.title + ' screenshot'; image.style.cssText = 'display:block;width:100%;height:100px;object-fit:cover;border-radius:8px'; gallery.appendChild(image); }); article.appendChild(gallery); }
    return article;
  }

  function setPreviewDevice(device) {
    var wrap = pageContent.querySelector('.site-preview-frame-wrap'); if (!wrap) return;
    wrap.dataset.device = device; wrap.style.setProperty('--preview-width', device === 'mobile' ? '390px' : device === 'tablet' ? '768px' : '100%');
    pageContent.querySelectorAll('[data-preview-device]').forEach(function (button) { var selected = button.dataset.previewDevice === device; button.classList.toggle('is-active', selected); button.setAttribute('aria-pressed', String(selected)); });
  }

  async function refreshWebsitePreview() {
    var frame = document.getElementById('website-preview-frame'); if (!frame) return;
    var sourceButton = pageContent.querySelector('[data-preview-source].is-active'); var source = sourceButton ? sourceButton.dataset.previewSource : 'draft';
    var snapshot = await service.snapshot(source);
    var profileSelector = pageContent.querySelector('#preview-profile'); if (profileSelector) currentPreviewProfileId = profileSelector.value;
    frame.onload = function () { try { if (frame.contentWindow.renderCareerSnapshot) frame.contentWindow.renderCareerSnapshot(snapshot, currentPreviewProfileId); else applyWebsiteSnapshot(snapshot, source); } catch (error) { toast('The website loaded, but some preview content could not be applied.', true); } };
    frame.src = '../ai-engineer/?portfolio-preview=1&nonce=' + Date.now();
  }

  function refreshPreviewIfOpen() { if (currentPage === 'preview' && document.getElementById('website-preview-frame')) refreshWebsitePreview(); }

  async function runWorkflow(action) {
    var supabaseMode = Boolean(service.adapter && service.adapter.isSupabase);
    if (action === 'save') { await service.saveDraft(); await refreshWorkflowControls(); toast(supabaseMode ? 'Draft saved in Supabase. It remains unpublished.' : 'Draft saved for this browser session.'); refreshPreviewIfOpen(); return; }
    var isPublish = action === 'publish';
    var title = isPublish ? 'Publish this portfolio draft?' : 'Discard this draft?';
    var detail = isPublish
      ? (supabaseMode ? 'This will publish the current Supabase draft. The public portfolio will read the new content; this does not deploy code to GitHub Pages.' : 'This promotes the current draft to the locally published snapshot. It does not update the live website.')
      : (supabaseMode ? 'This deletes the current Supabase draft and creates a fresh draft from the last published version.' : 'This restores the last locally published snapshot and removes all current draft edits.');
    dialogContent.innerHTML = '<div class="confirm-copy"><p class="page-eyebrow">' + (isPublish ? 'Publishing confirmation' : 'Discard confirmation') + '</p><h2 id="dialog-title">' + escapeHtml(title) + '</h2><p>' + escapeHtml(detail) + '</p><div class="confirm-actions"><button type="button" class="button button-light" data-action="close-dialog">Cancel</button><button type="button" class="button ' + (isPublish ? 'button-primary' : 'button-danger') + '" data-workflow-confirm="' + action + '">' + (isPublish ? (supabaseMode ? 'Publish to website' : 'Publish locally') : 'Discard draft') + '</button></div></div>';
    dialog.showModal();
  }


  var opsTrack = ['ai-engineer','data-scientist','data-analyst'];
  var opsStatus = ['planned','applied','interview','offer','rejected','withdrawn'];
  var opsTab = 'jobs';
  function opsOptions(items,selected) { return items.map(x=>'<option value="'+escapeHtml(x)+'" '+(selected===x?'selected':'')+'>'+escapeHtml(x.replace(/-/g,' '))+'</option>').join(''); }
  function opsBackend() { return service.adapter.isSupabase ? service.adapter : null; }
  function opsExport(name,data) {
    var blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    var url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  function opsClean(v,key) { if(Array.isArray(v))return v.map(x=>opsClean(x)); if(v&&typeof v==='object'){return Object.fromEntries(Object.entries(v).filter(([k,x])=>!(typeof x==='string'&&(x.includes('/object/sign/')||x.startsWith('blob:')))).map(([k,x])=>[k,opsClean(x,k)]));}return v; }
  async function opsQuery(table,cols='*') {var a=opsBackend(); if(!a)throw new Error('Connect the owner database to use this tool.');var r=await a.client.from(table).select(cols).eq('site_id',a.siteId);if(r.error)throw r.error;return r.data||[]; }
  async function renderOperations() {
    var top=pageHeading('Career tools','Manage private job tracking, traffic, media labels, backups and link health.')+
      '<div class="module-toolbar" aria-label="Career tools">'+[['jobs','Applications'],['analytics','Analytics'],['media','Image tags'],['general','Homepage projects'],['overrides','Role descriptions'],['history','Backups'],['links','Link health']].map(([k,t])=>'<button type="button" class="button '+(opsTab===k?'button-primary':'button-light')+'" data-ops-tab="'+k+'">'+t+'</button>').join('')+'</div>';
    var a=opsBackend(), esc=escapeHtml;
    try {
      if(opsTab==='jobs'){
        if(!a)return top+'<section class="card form-card"><h2>Private application tracker</h2><p>Connect your owner database. No job records are stored in demo mode.</p></section>';
        var jobs=(await opsQuery('career_applications')).sort((x,y)=>(x.follow_up_on||'9999').localeCompare(y.follow_up_on||'9999'));
        return top+'<section class="card form-card"><h2>Add an application</h2><form id="ops-job-form"><input name="id" type="hidden"><div class="form-grid">'+field('company','Company','',{required:true})+field('role','Job title','',{required:true})+'<label class="field">Career track<select name="career_track">'+opsOptions(opsTrack,'ai-engineer')+'</select></label><label class="field">Status<select name="status">'+opsOptions(opsStatus,'planned')+'</select></label>'+field('applied_on','Applied date','',{type:'date'})+field('follow_up_on','Follow-up date','',{type:'date'})+field('cv_version','CV filename / version','')+field('notes','Private notes','',{type:'textarea',full:true})+'</div><div class="form-actions"><button class="button button-primary">Save application</button></div></form></section><section class="card form-card"><h2>Applications ('+jobs.length+')</h2><p>Owner-only. No automatic messages or job submissions.</p>'+jobs.map(j=>'<div class="presentation-row"><div><strong>'+esc(j.company)+' · '+esc(j.role)+'</strong><p>'+esc(j.career_track)+' · '+esc(j.status)+(j.follow_up_on?' · Follow-up '+esc(j.follow_up_on):'')+'</p><p>'+esc(j.notes)+'</p></div><button class="button button-light" data-ops-edit="'+esc(j.id)+'">Edit</button><button class="button button-light" data-ops-delete="'+esc(j.id)+'">Delete</button></div>').join('')+(jobs.length?'':'<p>No applications yet.</p>')+'<button class="button button-light" id="ops-export-jobs">Download private application backup</button></section>';
      }
      if(opsTab==='analytics'){
        var rows=await opsQuery('career_daily_metrics');var cutoff=new Date(Date.now()-29*86400000).toISOString().slice(0,10);rows=rows.filter(r=>r.day>=cutoff);
        var groups={};rows.forEach(r=>{var k=r.page+' | '+r.event;groups[k]=(groups[k]||0)+Number(r.count);});
        return top+'<section class="card form-card"><h2>Traffic · last 30 days</h2><p>Approximate aggregated events, not unique people. No IP or personal information is stored. Location is unavailable in this free static setup; no false geography is shown.</p>'+Object.entries(groups).map(([k,v])=>'<div class="presentation-row"><strong>'+esc(k.replace(/_/g,' '))+'</strong><span>'+v+'</span></div>').join('')+(rows.length?'':'<p>No traffic recorded yet.</p>')+'<h3>Screen size and referral group</h3>'+['device','source'].map(key=>{var b={};rows.filter(r=>r.event==='page_view').forEach(r=>b[r[key]]=(b[r[key]]||0)+Number(r.count));return Object.entries(b).map(([k,v])=>'<p>'+esc(k)+' · '+v+'</p>').join('')}).join('')+'</section>';
      }
      if(opsTab==='media'){
        var media=(await service.list('media')).filter(m=>String(m.type).startsWith('image/')), tags=a?await opsQuery('career_media_tags'):[];
        return top+'<section class="card form-card"><h2>Reusable media labels</h2><p>Tag images by technology or project. Total known asset storage: '+niceBytes((await service.list('media')).reduce((n,m)=>n+(Number(m.size)||0),0))+' of 1 GB free storage baseline.</p><input type="search" id="ops-tag-search" placeholder="Search images or tags" aria-label="Search images or tags">'+media.map(m=>'<form class="presentation-row ops-tag-form" data-asset="'+esc(m.id)+'"><strong>'+esc(m.name)+'</strong><input name="tags" maxlength="240" aria-label="Tags for '+esc(m.name)+'" value="'+esc((tags.find(t=>t.asset_id===m.id)||{}).tags||'')+'" placeholder="AI, Tableau, Python"><button class="button button-light">Save tags</button></form>').join('')+'</section>';
      }

      if(opsTab==='general'){
        const projects=(await service.list('projects')).filter(p=>p.status!=='draft'&&p.visible!==false),home=await service.getSingleton('homepage')||{};
        const preferred=['smartreco-behavioral-ai-agent','spotter-freight-rate-ml','agentcare-ai-patient-coordination','phishing-detection-mlops','qazterion-agent'];
        const defaults=projects.slice().sort((a,b)=>{const rank=p=>{let k=preferred.findIndex(r=>String(p.github||'').includes(r));return k<0?99:k};return rank(a)-rank(b)}).slice(0,5).map(p=>p.id);
        const selected=(home.generalProjectIds||defaults).filter(id=>projects.some(p=>p.id===id));
        return top+'<section class="card form-card"><h2>General homepage projects</h2><p>Choose up to five projects in the order you want them displayed on the original homepage. Role pages keep their separate project assignments.</p><form id="ops-general-form"><div class="form-grid">'+Array.from({length:5},(_,i)=>'<label class="field">Position '+(i+1)+'<select name="slot'+i+'"><option value="">None</option>'+projects.map(p=>'<option value="'+escapeHtml(p.id)+'" '+(selected[i]===p.id?'selected':'')+'>'+escapeHtml(p.title)+'</option>').join('')+'</select></label>').join('')+'</div><button class="button button-primary">Save homepage selection</button></form></section>';
      }
      if(opsTab==='overrides'){
        var profiles=await service.list('profiles'),projects=await service.list('projects'),assign=await service.list('profileProjects');
        return top+'<section class="card form-card"><h2>Role-specific project descriptions</h2><p>Keep one project and customize its short description for any career track. Leave blank to use the central description.</p>'+profiles.map(p=>'<h3>'+esc(p.name)+'</h3>'+assign.filter(x=>x.profileId===p.id&&x.visible!==false).map(x=>{var pr=projects.find(j=>j.id===x.projectId);if(!pr)return '';return '<form class="presentation-row ops-override-form" data-profile="'+esc(p.id)+'" data-project="'+esc(pr.id)+'"><label><strong>'+esc(pr.title)+'</strong><textarea name="description" maxlength="1000" rows="3" placeholder="'+esc(pr.description||'')+'">'+esc((p.projectOverrides||{})[pr.id]||'')+'</textarea></label><button class="button button-light">Save description</button></form>';}).join('')).join('')+'</section>';
      }
      if(opsTab==='history'){
        var revisions=a?await opsQuery('site_revisions','id,status,revision_number,published_at,created_at'):[];
        revisions.sort((x,y)=>y.revision_number-x.revision_number);
        return top+'<section class="card form-card"><h2>Version history</h2><p>Restore an archived snapshot to a new private draft. Your live site stays unchanged until you publish. The current draft is archived, not deleted.</p><button id="ops-backup" class="button button-primary">Download draft JSON backup</button><p>Media references are retained; this file contains private draft content. Store it securely.</p>'+revisions.map(r=>'<div class="presentation-row"><strong>Revision '+r.revision_number+' · '+esc(r.status)+'</strong><span>'+esc(r.published_at||r.created_at)+'</span>'+(r.status==='archived'?'<button class="button button-light" data-ops-restore="'+esc(r.id)+'">Restore as draft</button>':'')+'</div>').join('')+'</section>';
      }
      if(opsTab==='links'){
        var links=[];for(var p of await service.list('projects')){for(var x of [['Source',p.github],['Demo',p.demo]])if(x[1])links.push([p.title+' · '+x[0],x[1]]);}links.push(['Homepage','/'],['AI Engineer','/ai-engineer/'],['Data Scientist','/data-scientist/'],['Data Analyst','/data-analyst/'],['General CV','/resume.pdf']);
        return top+'<section class="card form-card"><h2>Link health</h2><p>Check same-origin URLs automatically. External sites can block browser checks; those results are marked unverified, never falsely declared broken.</p><button id="ops-check-links" class="button button-primary">Check links</button>'+links.map(([name,url])=>{var href;try{var u=new URL(url,location.origin);if(['https:','http:'].includes(u.protocol))href=u.href;}catch(_){}return '<div class="presentation-row" data-ops-link="'+esc(href||'')+'"><strong>'+esc(name)+'</strong>'+(href?'<a href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">Open ↗</a>':'')+'<span class="ops-link-result">'+(href?'Not checked':'Invalid URL')+'</span></div>';}).join('')+'</section>';
      }
    }catch(err){return top+'<section class="card form-card"><h2>Temporarily unavailable</h2><p>'+esc(err.message||'Database request failed.')+'</p><p>No public portfolio content was changed.</p></section>';}
    return top;
  }
  function bindOperations(){
    var a=opsBackend();
    pageContent.querySelectorAll('[data-ops-tab]').forEach(b=>b.onclick=()=>{opsTab=b.dataset.opsTab;renderPage('operations');});
    var form=pageContent.querySelector('#ops-job-form');
    if(form&&a){
      form.addEventListener('submit',async e=>{e.preventDefault();try{var fd=new FormData(form),row=Object.fromEntries(fd.entries()),id=row.id;delete row.id;row.site_id=a.siteId;row.company=row.company.trim();row.role=row.role.trim();for(var k of ['applied_on','follow_up_on'])if(!row[k])row[k]=null;var q=a.client.from('career_applications'),res=await(id?q.update(row).eq('site_id',a.siteId).eq('id',id):q.insert(row));if(res.error)throw res.error;toast('Application saved privately.');renderPage('operations');}catch(err){toast(err.message,true);}});
      pageContent.querySelectorAll('[data-ops-edit]').forEach(b=>b.onclick=async()=>{try{var jobs=await opsQuery('career_applications');var row=jobs.find(r=>r.id===b.dataset.opsEdit);if(row){for(var el of form.elements)if(el.name&&el.name in row)el.value=row[el.name]||'';form.scrollIntoView({behavior:'smooth'});form.elements.company.focus();}}catch(err){toast(err.message,true);}});
      pageContent.querySelectorAll('[data-ops-delete]').forEach(b=>b.onclick=()=>openConfirm('Delete this application?','Only this private application record will be deleted.',async()=>{try{var r=await a.client.from('career_applications').delete().eq('site_id',a.siteId).eq('id',b.dataset.opsDelete);if(r.error)throw r.error;renderPage('operations');}catch(err){toast(err.message,true);}},'Delete',true));
      pageContent.querySelector('#ops-export-jobs').onclick=async()=>{try{opsExport('private-job-applications.json',await opsQuery('career_applications'));}catch(err){toast(err.message,true);}};
    }
    pageContent.querySelectorAll('.ops-tag-form').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();try{if(!a)throw new Error('Connect owner database.');var r=await a.client.from('career_media_tags').upsert({site_id:a.siteId,asset_id:f.dataset.asset,tags:f.elements.tags.value.trim()});if(r.error)throw r.error;toast('Image tags saved.');}catch(err){toast(err.message,true);}}));
    var tagSearch=pageContent.querySelector('#ops-tag-search');if(tagSearch)tagSearch.oninput=()=>pageContent.querySelectorAll('.ops-tag-form').forEach(f=>f.hidden=!(f.textContent+' '+f.elements.tags.value).toLowerCase().includes(tagSearch.value.toLowerCase()));

    var general=pageContent.querySelector('#ops-general-form');if(general)general.addEventListener('submit',async e=>{e.preventDefault();try{let ids=Array.from(new FormData(general).values()).filter(Boolean);if(!ids.length)throw new Error('Choose at least one project.');if(new Set(ids).size!==ids.length)throw new Error('Each project may be selected once.');let home=await service.getSingleton('homepage')||{};await service.setSingleton('homepage',Object.assign({},home,{generalProjectIds:ids}));toast('Homepage project selection saved to draft.');}catch(err){toast(err.message,true);}});
    pageContent.querySelectorAll('.ops-override-form').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();try{var profile=await service.get('profiles',f.dataset.profile),o=Object.assign({},profile.projectOverrides||{}),desc=f.elements.description.value.trim();if(desc)o[f.dataset.project]=desc;else delete o[f.dataset.project];await service.update('profiles',profile.id,{projectOverrides:o});toast('Description saved to draft.');}catch(err){toast(err.message,true);}}));
    var backup=pageContent.querySelector('#ops-backup');if(backup)backup.onclick=()=>opsExport('portfolio-private-draft.json',opsClean(service.snapshot('current')));
    pageContent.querySelectorAll('[data-ops-restore]').forEach(b=>b.onclick=()=>openConfirm('Restore archived version as draft?','The current draft will be archived. Published content remains unchanged until you publish again.',async()=>{try{var r=await a.client.rpc('restore_career_revision',{p_site_id:a.siteId,p_source:b.dataset.opsRestore});if(r.error)throw r.error;a.draftRevisionId=r.data;await a.reloadFromServer();await renderPage('operations');toast('Version restored as private draft.');}catch(err){toast(err.message,true);}},'Restore draft',false));
    var check=pageContent.querySelector('#ops-check-links');if(check)check.onclick=async()=>{check.disabled=true;await Promise.all([...pageContent.querySelectorAll('[data-ops-link]')].map(async el=>{var out=el.querySelector('.ops-link-result');if(!el.dataset.opsLink)return;var u=new URL(el.dataset.opsLink);if(u.origin!==location.origin){out.textContent='External · verify by opening';return;}try{var r=await fetch(u.href,{method:'HEAD',cache:'no-cache'});out.textContent=r.ok?'OK ('+r.status+')':'HTTP '+r.status;}catch(_){out.textContent='Unable to verify';}}));check.disabled=false;};
  }
  async function renderPage(page) {
    currentPage = labels[page] ? page : 'overview';
    document.getElementById('current-page-label').textContent = labels[currentPage];
    var more = document.getElementById('advanced-nav'); if (more && more.querySelector('[data-page="' + currentPage + '"]')) more.open = true;
    document.querySelectorAll('.nav-item').forEach(function (button) { button.classList.toggle('is-active', button.dataset.page === currentPage); button.setAttribute('aria-current', button.dataset.page === currentPage ? 'page' : 'false'); });
    await Promise.all(['projects', 'certifications', 'skills', 'achievements'].map(async function (key) { var counter = document.querySelector('[data-count="' + key + '"]'); if (counter) counter.textContent = (await service.list(key)).length; }));
    if (location.hash.slice(1) !== currentPage) history.replaceState(null, '', '#' + currentPage);
    if (currentPage === 'overview') pageContent.innerHTML = await renderOverview();
    else if (moduleDefinitions[currentPage]) pageContent.innerHTML = await renderModule(currentPage);
    else if (currentPage === 'profile') pageContent.innerHTML = await renderProfile();
    else if (currentPage === 'homepage') pageContent.innerHTML = await renderHomepage();
    else if (currentPage === 'presentations') pageContent.innerHTML = await renderPresentations();
    else if (currentPage === 'skillPresentations') pageContent.innerHTML = await renderSkillPresentations();
    else if (currentPage === 'media') pageContent.innerHTML = await renderMedia();
    else if (currentPage === 'resume') pageContent.innerHTML = await renderResume();
    else if (currentPage === 'preview') pageContent.innerHTML = await renderPreview();
    else if (currentPage === 'operations') { pageContent.innerHTML = await renderOperations(); bindOperations(); }
    pageContent.classList.toggle('career-operations',currentPage==='operations');
    if (currentPage === 'preview') { setPreviewDevice('desktop'); refreshWebsitePreview(); }
    await refreshWorkflowControls();
    attachPageHandlers();
    pageContent.classList.remove('page-enter'); void pageContent.offsetWidth; pageContent.classList.add('page-enter');
    pageContent.querySelectorAll('.card,.metric-card,.presentation-row').forEach(function (card, index) { card.style.setProperty('--entry-delay', Math.min(index, 6) * 35 + 'ms'); });
    pageContent.focus({ preventScroll: true });
  }

  function attachPageHandlers() {
    var previewProfileSelect = pageContent.querySelector('#preview-profile');
    if (previewProfileSelect) previewProfileSelect.addEventListener('change', function () { currentPreviewProfileId = previewProfileSelect.value; refreshWebsitePreview(); });
    var profileSelect = pageContent.querySelector('#presentation-profile');
    if (profileSelect) profileSelect.addEventListener('change', function () { currentPreviewProfileId = profileSelect.value; renderPage('presentations'); });
    pageContent.querySelectorAll('[data-profile-assignment]').forEach(function (checkbox) { checkbox.addEventListener('change', async function () {
      var parts = checkbox.dataset.profileAssignment.split('|'); var profileId = parts[0]; var projectId = parts[1]; var all = await service.list('profileProjects'); var relation = all.find(function (item) { return item.profileId === profileId && item.projectId === projectId; });
      if (relation) await service.update('profileProjects', relation.id, { visible: checkbox.checked });
      else if (checkbox.checked) await service.create('profileProjects', { profileId: profileId, projectId: projectId, order: all.filter(function (item) { return item.profileId === profileId && item.visible !== false; }).length, presentation: 'extra', visible: true });
      currentPreviewProfileId = profileId; await renderPage('presentations'); toast('Project assignment updated for ' + ((await service.list('profiles')).find(function (item) { return item.id === profileId; }) || {}).name + '.');
    }); });
    pageContent.querySelectorAll('[data-presentation]').forEach(function (select) { select.addEventListener('change', async function () {
      var profileId = (pageContent.querySelector('#presentation-profile') || {}).value || currentPreviewProfileId; var projectId = select.dataset.presentation; var assignments = await service.list('profileProjects'); var existing = assignments.find(function (item) { return item.profileId === profileId && item.projectId === projectId; });
      if (select.value === 'unassigned') { if (existing) await service.remove('profileProjects', existing.id); }
      else if (existing) await service.update('profileProjects', existing.id, { presentation: select.value === 'hidden' ? existing.presentation || 'extra' : select.value, visible: select.value !== 'hidden' });
      else await service.create('profileProjects', { profileId: profileId, projectId: projectId, order: assignments.filter(function (item) { return item.profileId === profileId; }).length, presentation: select.value === 'hidden' ? 'extra' : select.value, visible: select.value !== 'hidden' });
      await renderPage('presentations'); toast('Project presentation updated for this profile.');
    }); });
    var skillProfileSelect = pageContent.querySelector('#skills-profile');
    if (skillProfileSelect) skillProfileSelect.addEventListener('change', function () { currentSkillsProfileId = skillProfileSelect.value; renderPage('skillPresentations'); });
    pageContent.querySelectorAll('[data-skill-visible]').forEach(function (checkbox) { checkbox.addEventListener('change', async function () {
      var skillId = checkbox.dataset.skillVisible; var profileId = currentSkillsProfileId; var rows = await service.list('profileSkills'); var relation = rows.find(function (item) { return item.profileId === profileId && item.skillId === skillId; });
      if (relation) await service.update('profileSkills', relation.id, { visible: checkbox.checked });
      else if (checkbox.checked) await service.create('profileSkills', { profileId: profileId, skillId: skillId, order: rows.filter(function (item) { return item.profileId === profileId; }).length, visible: true });
      await renderPage('skillPresentations'); toast('Skill visibility updated for this profile.');
    }); });
    pageContent.querySelectorAll('[data-skill-order]').forEach(function (input) { input.addEventListener('change', async function () {
      var rows = await service.list('profileSkills'); var relation = rows.find(function (item) { return item.profileId === currentSkillsProfileId && item.skillId === input.dataset.skillOrder; });
      if (relation) await service.update('profileSkills', relation.id, { order: Math.max(0, Number(input.value) - 1) });
      await renderPage('skillPresentations'); toast('Skill order saved for this profile.');
    }); });
    pageContent.querySelectorAll('[data-skill-move]').forEach(function (button) { button.addEventListener('click', async function () {
      var delta = Number(button.dataset.skillMove); var skillId = button.dataset.skillId;
      var rows = (await service.list('profileSkills')).filter(function (item) { return item.profileId === currentSkillsProfileId; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
      var index = rows.findIndex(function (item) { return item.skillId === skillId; }); var next = index + delta;
      if (index < 0 || next < 0 || next >= rows.length) return;
      var moved = rows.splice(index, 1)[0]; rows.splice(next, 0, moved);
      await Promise.all(rows.map(function (item, i) { return service.update('profileSkills', item.id, { order: i }); }));
      await renderPage('skillPresentations'); toast('Skill order updated.');
    }); });
    pageContent.querySelectorAll('[data-cat-move]').forEach(function (button) { button.addEventListener('click', async function () {
      await service.move('skillCategories', button.dataset.catId, Number(button.dataset.catMove));
      await renderPage('skills'); toast('Category order updated.');
    }); });
    pageContent.querySelectorAll('[data-profile-cat-move]').forEach(function (button) { button.addEventListener('click', async function () {
      var catName = button.dataset.catName; var delta = Number(button.dataset.profileCatMove);
      var skills = await service.list('skills');
      var rows = (await service.list('profileSkills')).filter(function (item) { return item.profileId === currentSkillsProfileId; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
      var catOrder = [];
      rows.forEach(function (r) { var sk = skills.find(function (s) { return s.id === r.skillId; }); var c = (sk && sk.category) || 'Other'; if (catOrder.indexOf(c) < 0) catOrder.push(c); });
      var index = catOrder.indexOf(catName); var next = index + delta;
      if (index < 0 || next < 0 || next >= catOrder.length) return;
      var moved = catOrder.splice(index, 1)[0]; catOrder.splice(next, 0, moved);
      var reordered = [];
      catOrder.forEach(function (c) { rows.forEach(function (r) { var sk = skills.find(function (s) { return s.id === r.skillId; }); if (((sk && sk.category) || 'Other') === c) reordered.push(r); }); });
      await Promise.all(reordered.map(function (item, i) { return service.update('profileSkills', item.id, { order: i }); }));
      await renderPage('skillPresentations'); toast('Category display order updated for this profile.');
    }); });
    var sectionMove = async function (key, delta) { var settings = await service.getSingleton('homepage'); var order = settings.sectionOrder || []; var index = order.indexOf(key); var next = index + delta; if (index < 0 || next < 0 || next >= order.length) return; var value = order[index]; order.splice(index, 1); order.splice(next, 0, value); settings.sectionOrder = order; await service.setSingleton('homepage', settings); await renderPage('homepage'); toast('Section order updated.'); };
    pageContent.querySelectorAll('[data-section-move]').forEach(function (button) { button.addEventListener('click', function () { sectionMove(button.dataset.sectionKey, Number(button.dataset.sectionMove)); }); });
    var draggedSection = null;
    pageContent.querySelectorAll('[data-section-order]').forEach(function (row) { row.addEventListener('dragstart', function () { draggedSection = row.dataset.sectionOrder; }); row.addEventListener('dragover', function (event) { event.preventDefault(); }); row.addEventListener('drop', async function (event) { event.preventDefault(); if (!draggedSection || draggedSection === row.dataset.sectionOrder) return; var settings = await service.getSingleton('homepage'); var order = settings.sectionOrder || []; order = order.filter(function (key) { return key !== draggedSection; }); order.splice(Math.max(0, order.indexOf(row.dataset.sectionOrder)), 0, draggedSection); settings.sectionOrder = order; await service.setSingleton('homepage', settings); await renderPage('homepage'); }); });
    var draggedProject = null;
    pageContent.querySelectorAll('.presentation-row').forEach(function (row) { row.addEventListener('dragstart', function () { draggedProject = row.dataset.projectId; row.classList.add('is-dragging'); }); row.addEventListener('dragend', function () { row.classList.remove('is-dragging'); }); row.addEventListener('dragover', function (event) { event.preventDefault(); }); row.addEventListener('drop', async function (event) { event.preventDefault(); if (!draggedProject || draggedProject === row.dataset.projectId) return; var profileId = (pageContent.querySelector('#presentation-profile') || {}).value || currentPreviewProfileId; var assignments = (await service.list('profileProjects')).filter(function (item) { return item.profileId === profileId; }).sort(function (a, b) { return (a.order || 0) - (b.order || 0); }); var dragged = assignments.find(function (item) { return item.projectId === draggedProject; }); var target = assignments.find(function (item) { return item.projectId === row.dataset.projectId; }); if (!dragged || !target) return; assignments = assignments.filter(function (item) { return item !== dragged; }); assignments.splice(assignments.indexOf(target), 0, dragged); await Promise.all(assignments.map(function (item, index) { return service.update('profileProjects', item.id, { order: index }); })); await renderPage('presentations'); toast('Project ordering saved for this profile.'); }); });
    var search = document.getElementById('module-search');
    if (search) {
      var redraw = async function () {
        var type = currentPage; var def = moduleDefinitions[type]; var list = await service.list(def.collection);
        var query = search.value.trim().toLowerCase();
        var activeFilters = Array.from(pageContent.querySelectorAll('[data-filter]')).map(function (select) { return [select.dataset.filter, select.value]; }).filter(function (entry) { return entry[1]; });
        var filtered = list.filter(function (item) { return JSON.stringify(item).toLowerCase().includes(query) && activeFilters.every(function (entry) { return String(item[entry[0]] || '') === entry[1]; }); });
        var tbody = document.getElementById('table-body');
        if (tbody) tbody.innerHTML = type === 'projects' ? filtered.map(function (item) { return renderProjectRow(item, list.findIndex(function (candidate) { return candidate.id === item.id; }), list.length); }).join('') : filtered.map(function (item) { return renderGenericRow(type, item); }).join('');
        var empty = document.getElementById('filter-empty'); if (empty) empty.hidden = filtered.length > 0;
        var count = document.getElementById('result-count'); if (count) count.textContent = filtered.length + (filtered.length === 1 ? ' item' : ' items');
      };
      search.addEventListener('input', redraw);
      pageContent.querySelectorAll('[data-filter]').forEach(function (select) { select.addEventListener('change', redraw); });
    }
    var mediaInput = pageContent.querySelector('.media-upload-input');
    if (mediaInput) mediaInput.addEventListener('change', async function () { if (!mediaInput.files.length) return; var files = Array.from(mediaInput.files); if (files.some(function (file) { return !file.type.startsWith('image/'); })) { toast('Choose image files for the media library.', true); return; } await service.addMedia(files); await renderPage('media'); toast(files.length + (files.length === 1 ? ' image added.' : ' images added.') + ' These previews are temporary.'); });
    pageContent.querySelectorAll('.replace-media-input').forEach(function (input) { input.addEventListener('change', async function () { var file = input.files[0]; if (!file || !file.type.startsWith('image/')) { toast('Choose an image file.', true); return; } await service.replaceMedia(input.dataset.id, file); await renderPage('media'); toast('Image replaced for this session.'); }); });
    var mediaSearch = document.getElementById('media-search');
    if (mediaSearch) mediaSearch.addEventListener('input', function () { var query = mediaSearch.value.trim().toLowerCase(); pageContent.querySelectorAll('.media-card').forEach(function (card) { card.hidden = !card.textContent.toLowerCase().includes(query); }); });
    pageContent.querySelectorAll('.role-cv-input').forEach(function(input) {
      input.addEventListener('change', async function() {
        var file = input.files[0]; if (!file) return;
        if (file.type !== 'application/pdf' || !file.name.toLowerCase().endsWith('.pdf') || file.size > 5 * 1024 * 1024) { toast('Choose a valid PDF under 5 MB.', true); return; }
        var magic = new Uint8Array(await file.slice(0,5).arrayBuffer());
        if (String.fromCharCode.apply(null,magic) !== '%PDF-') { toast('This file is not a valid PDF.', true); return; }
        input.disabled = true;
        try {
          var profile = (await service.list('profiles')).find(function(p){return p.id === input.dataset.roleProfile;});
          if (!profile) throw new Error('Career page not found');
          if (service.adapter && service.adapter.isSupabase) {
            await service.adapter.setRoleResume(profile,file);
            toast('Private CV saved to draft. Publish the draft when ready.');
          } else {
            var current = JSON.parse(JSON.stringify(await service.getSingleton('resume') || {}));
            current.roles = current.roles || {};
            var old = current.roles[profile.slug]; if(old && old.localUrl) URL.revokeObjectURL(old.localUrl);
            current.roles[profile.slug] = {fileName:file.name,localUrl:URL.createObjectURL(file)};
            await service.setSingleton('resume',current);
            toast('CV preview saved locally; no file uploaded.');
          }
          await renderPage('resume');
        } catch (error) {toast(error.message || 'CV upload did not finish.', true);input.disabled=false;}
      });
    });

  }

  async function handlePageClick(event) {
    var link = event.target.closest('[data-page-link]');
    if (link) { event.preventDefault(); await renderPage(link.dataset.pageLink); return; }
    var button = event.target.closest('[data-action]'); if (!button) return;
    var action = button.dataset.action; var type = button.dataset.type; var id = button.dataset.id;
    if (action === 'import-initial-content') {
      if (!service.adapter || !service.adapter.isSupabase || !window.PORTFOLIO_INITIAL_DATA) { toast('Supabase is not ready to import content.', true); return; }
      openConfirm('Import the current portfolio into this draft?', 'This writes the current website content to your private Supabase draft. It does not publish anything. You can review the result in Website Preview before publishing.', async function () {
        try {
          var imported = await service.adapter.importInitialContent(window.PORTFOLIO_INITIAL_DATA);
          await renderPage('overview');
          toast(imported ? 'Portfolio content imported to the private draft. Review it in Website Preview.' : 'The current portfolio content was already imported.');
        } catch (error) {
          toast(error && error.message ? error.message : 'Portfolio import failed. No publish action was taken.', true);
        }
      }, 'Import to draft', false);
      return;
    }
    if (action === 'add') { openEditor(type); return; }
    if (action === 'edit') { openEditor(type, await service.get(type, id)); return; }
    if (action === 'duplicate') { await service.duplicate(type, id); await renderPage(currentPage); toast('Project duplicated as a draft.'); return; }
    if (action === 'delete') { var item = await service.get(type, id); openConfirm('Delete ' + getTitle(item, type) + '?', 'This removes the item from the temporary admin session. The public website is not changed.', async function () { await service.remove(type, id); if (type === 'projects' || type === 'profiles') { var relations = await service.list('profileProjects'); await Promise.all(relations.filter(function (relation) { return type === 'projects' ? relation.projectId === id : relation.profileId === id; }).map(function (relation) { return service.remove('profileProjects', relation.id); })); } if (type === 'skills' || type === 'profiles') { var skillRelations = await service.list('profileSkills'); await Promise.all(skillRelations.filter(function (relation) { return type === 'skills' ? relation.skillId === id : relation.profileId === id; }).map(function (relation) { return service.remove('profileSkills', relation.id); })); } }); return; }
    if (action === 'move') { await service.move(type, id, Number(button.dataset.delta)); await renderPage(currentPage); toast('Project order updated for this session.'); return; }
    if (action === 'preview') { await openPreview(id); return; }
    if (action === 'close-dialog') { dialog.close(); return; }
    if (action === 'publish-preview' || action === 'draft-preview') { var nextStatus = action === 'publish-preview' ? 'published' : 'draft'; await service.update('projects', id, { status: nextStatus }); dialog.close(); await renderPage('projects'); toast('Project marked as ' + nextStatus + ' for preview. The public site is unchanged.'); return; }
    if (action === 'delete-media') { openConfirm('Delete this image?', 'The image preview will be removed from this temporary media library.', async function () { await service.removeMedia(id); }); return; }
    if (action === 'rename-category') {
      var cat = await service.get('skillCategories', id); if (!cat) return;
      dialogContent.innerHTML = '<div class="dialog-content"><div class="dialog-heading"><p class="page-eyebrow">Skill category</p><h2 id="dialog-title">Rename category</h2></div><div class="dialog-body"><form id="rename-category-form" data-id="' + escapeHtml(cat.id) + '"><div class="form-grid">' + field('name', 'Category name', cat.name, { required: true, full: true }) + '</div><div class="form-actions"><button type="button" class="button button-light" data-action="close-dialog">Cancel</button><button type="submit" class="button button-primary">Rename category</button></div></form></div></div>';
      dialog.showModal(); return;
    }
    if (action === 'delete-category') {
      var targetCat = await service.get('skillCategories', id); if (!targetCat) return;
      var allCats = await service.list('skillCategories'); var otherCats = allCats.filter(function (c) { return c.id !== targetCat.id; });
      var affected = (await service.list('skills')).filter(function (s) { return (s.category || 'Other') === targetCat.name; });
      if (!affected.length) {
        openConfirm('Delete category "' + targetCat.name + '"?', 'No skills currently use this category.', async function () { await service.remove('skillCategories', targetCat.id); });
      } else {
        var targetChoices = otherCats.map(function (c) { return [c.name, c.name]; });
        if (!targetChoices.length) targetChoices.push(['Other', 'Other']);
        dialogContent.innerHTML = '<div class="dialog-content"><div class="dialog-heading"><p class="page-eyebrow">Safe category deletion</p><h2 id="dialog-title">Reassign ' + affected.length + (affected.length === 1 ? ' skill' : ' skills') + '</h2><p>Skills in “' + escapeHtml(targetCat.name) + '” must be moved before deleting this category.</p></div><div class="dialog-body"><form id="delete-category-form" data-id="' + escapeHtml(targetCat.id) + '"><div class="form-grid">' + field('reassignTo', 'Move skills to category', targetChoices[0][0], { type: 'select', full: true, choices: targetChoices }) + '</div><div class="form-actions"><button type="button" class="button button-light" data-action="close-dialog">Cancel</button><button type="submit" class="button button-danger">Move skills &amp; delete category</button></div></form></div></div>';
        dialog.showModal();
      }
      return;
    }
    if (action === 'reset-resume') { await service.setSingleton('resume', { fileName: 'resume.pdf', url: '../resume.pdf', isTemporary: false, file: null }); await renderPage('resume'); toast('Showing the current website résumé again.'); }
  }

  document.addEventListener('click', function (event) {
    var workflow = event.target.closest('[data-workflow]');
    if (workflow) { runWorkflow(workflow.dataset.workflow); return; }
    var confirm = event.target.closest('[data-workflow-confirm]');
    if (confirm) { var action = confirm.dataset.workflowConfirm; var remotePublish = Boolean(service.adapter && service.adapter.isSupabase); dialog.close(); (action === 'publish' ? service.publishDraft() : service.discardDraft()).then(async function () { await renderPage(currentPage); toast(action === 'publish' ? (remotePublish ? 'Draft published to Supabase and the public portfolio.' : 'Published snapshot updated in this browser only; the live site is unchanged.') : (remotePublish ? 'Draft discarded. Restored the last published Supabase version.' : 'Draft discarded. Restored the last locally published version.')); }).catch(function (error) { toast(error && error.message ? error.message : 'The publishing action failed.', true); }); return; }
    var source = event.target.closest('[data-preview-source]');
    if (source) { pageContent.querySelectorAll('[data-preview-source]').forEach(function (button) { var active = button === source; button.classList.toggle('is-active', active); button.setAttribute('aria-pressed', String(active)); }); refreshWebsitePreview(); return; }
    var device = event.target.closest('[data-preview-device]');
    if (device) { setPreviewDevice(device.dataset.previewDevice); return; }
    if (event.target.closest('[data-preview-refresh]')) { refreshWebsitePreview(); toast('Website preview refreshed from the selected content version.'); }
  });

  async function handleSubmit(event) {
    var form = event.target;
    if (form.id === 'add-category-form') {
      event.preventDefault();
      var name = String(new FormData(form).get('categoryName') || '').trim();
      if (!name) return;
      var cats = await service.list('skillCategories');
      if (cats.some(function (c) { return c.name.toLowerCase() === name.toLowerCase(); })) { toast('That category already exists.', true); return; }
      await service.create('skillCategories', { name: name, order: cats.length });
      await renderPage('skills'); toast('Category "' + name + '" added.'); return;
    }
    if (form.id === 'rename-category-form') {
      event.preventDefault();
      var catId = form.dataset.id; var nextName = String(new FormData(form).get('name') || '').trim();
      if (!nextName) return;
      var existingCat = await service.get('skillCategories', catId); if (!existingCat) return;
      var dup = (await service.list('skillCategories')).some(function (c) { return c.id !== catId && c.name.toLowerCase() === nextName.toLowerCase(); });
      if (dup) { toast('Another category already has that name.', true); return; }
      var oldName = existingCat.name;
      await service.update('skillCategories', catId, { name: nextName });
      var allSkills = await service.list('skills');
      await Promise.all(allSkills.filter(function (s) { return s.category === oldName; }).map(function (s) { return service.update('skills', s.id, { category: nextName }); }));
      dialog.close(); await renderPage('skills'); toast('Category renamed to "' + nextName + '".'); return;
    }
    if (form.id === 'delete-category-form') {
      event.preventDefault();
      var delId = form.dataset.id; var targetName = String(new FormData(form).get('reassignTo') || 'Other').trim();
      var delCat = await service.get('skillCategories', delId); if (!delCat) return;
      var catsNow = await service.list('skillCategories');
      if (!catsNow.some(function (c) { return c.name === targetName; })) await service.create('skillCategories', { name: targetName, order: catsNow.length });
      var skillsToMove = (await service.list('skills')).filter(function (s) { return (s.category || 'Other') === delCat.name; });
      await Promise.all(skillsToMove.map(function (s) { return service.update('skills', s.id, { category: targetName }); }));
      await service.remove('skillCategories', delId);
      dialog.close(); await renderPage('skills'); toast('Moved ' + skillsToMove.length + ' skills to "' + targetName + '" and deleted category.'); return;
    }
    if (form.id === 'editor-form') { event.preventDefault(); try { await handleEditorSubmit(form); } catch (error) { toast(error.message || 'The item could not be saved.', true); } return; }
    if (form.id === 'profile-form') { event.preventDefault(); if (!validOptionalUrls(form)) return; var profileData = new FormData(form); var profile = {}; profileData.forEach(function (value, key) { profile[key] = String(value).trim(); }); await service.setSingleton('profile', profile); var socials = await service.list('socialLinks'); await Promise.all(socials.map(function (item) { if (item.id === 'linkedin') return service.update('socialLinks', item.id, { url: profile.linkedin, label: 'LinkedIn' }); if (item.id === 'github') return service.update('socialLinks', item.id, { url: profile.github, label: 'GitHub' }); })); await renderPage('profile'); toast('About & Profile saved for this session without altering profile hero copy.'); return; }
    if (form.id === 'homepage-form') { event.preventDefault(); var data = new FormData(form); var current = await service.getSingleton('homepage'); current.heading = fieldValue(data, 'heading'); current.description = fieldValue(data, 'description'); current.heroFocus = fieldValue(data, 'heroFocus'); current.heroProof = fieldValue(data, 'heroProof'); current.workflow = current.workflow || { stages: [], captions: [] }; current.workflow.kicker = fieldValue(data, 'workflowKicker'); current.workflow.title = fieldValue(data, 'workflowTitle'); current.workflow.footnote = fieldValue(data, 'workflowFootnote'); current.workflow.stages = [0,1,2,3].map(function (index) { return fieldValue(data, 'workflowStage' + index); }); current.workflow.captions = [0,1,2,3].map(function (index) { return fieldValue(data, 'workflowCaption' + index); }); current.ctaPrimaryLabel = fieldValue(data, 'ctaPrimaryLabel'); current.ctaPrimaryUrl = fieldValue(data, 'ctaPrimaryUrl'); current.ctaSecondaryLabel = fieldValue(data, 'ctaSecondaryLabel'); current.ctaSecondaryUrl = fieldValue(data, 'ctaSecondaryUrl'); current.activeProfileId = fieldValue(data, 'activeProfileId'); current.featuredProjectCount = Math.max(0, Number(fieldValue(data, 'featuredProjectCount')) || 0); current.sectionText = current.sectionText || {}; Object.keys(current.sectionText).forEach(function (key) { current.sectionText[key] = fieldValue(data, 'section_' + key); }); Object.keys(current.visibility).forEach(function (key) { current.visibility[key] = data.has('visible_' + key); }); var activeProfile = (await service.list('profiles')).find(function (profile) { return profile.id === current.activeProfileId; }); if (activeProfile) await service.update('profiles', activeProfile.id, { headline: current.heading, intro: current.description, focus: current.heroFocus, featuredProjectCount: current.featuredProjectCount }); await service.setSingleton('homepage', current); await service.setSingleton('footer', { copyright: fieldValue(data, 'footerCopyright') }); await renderPage('homepage'); toast('Homepage settings saved for this session.'); }
  }

  document.getElementById('side-nav').addEventListener('click', function (event) { var button = event.target.closest('[data-page]'); if (button) { closeMobileNav(); renderPage(button.dataset.page); } });
  pageContent.addEventListener('click', handlePageClick);
  dialogContent.addEventListener('click', handlePageClick);
  document.addEventListener('submit', handleSubmit);
  document.getElementById('mobile-menu').addEventListener('click', function () { var sidebar = document.getElementById('admin-sidebar'); var scrim = document.getElementById('sidebar-scrim'); var button = document.getElementById('mobile-menu'); var open = !sidebar.classList.contains('is-open'); sidebar.classList.toggle('is-open', open); scrim.hidden = !open; button.setAttribute('aria-expanded', String(open)); button.setAttribute('aria-label', open ? 'Close admin navigation' : 'Open admin navigation'); });
  function closeMobileNav() { var sidebar = document.getElementById('admin-sidebar'); var scrim = document.getElementById('sidebar-scrim'); var button = document.getElementById('mobile-menu'); sidebar.classList.remove('is-open'); scrim.hidden = true; button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-label', 'Open admin navigation'); }
  document.getElementById('sidebar-scrim').addEventListener('click', closeMobileNav);
  document.addEventListener('keydown', function (event) { if (event.key === 'Escape' && document.getElementById('admin-sidebar').classList.contains('is-open')) { closeMobileNav(); document.getElementById('mobile-menu').focus(); } });
  dialog.addEventListener('click', function (event) { var removeShot = event.target.closest('[data-remove-existing-shot]'); if (removeShot) { removeShot.closest('[data-shot-index]').hidden = true; return; } if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', function () { tempUrls.forEach(function (url) { URL.revokeObjectURL(url); }); tempUrls = []; });

  var initialPage = location.hash.slice(1);
  async function bootstrapAdmin() {
    var cfg = window.PORTFOLIO_SUPABASE_CONFIG;
    var modeChip = document.getElementById('session-mode-chip');
    var signOutBtn = document.getElementById('admin-signout-btn');
    var authGate = document.getElementById('auth-gate');
    var loginForm = document.getElementById('admin-login-form');
    var authError = document.getElementById('auth-error');
    function showSetupGate(message, hideForm) {
      if (authGate) authGate.hidden = false;
      if (authError) { authError.textContent = message; authError.hidden = false; }
      if (loginForm && hideForm) loginForm.hidden = true;
      if (modeChip) modeChip.textContent = 'Admin setup required';
    }
    var supabaseConfigured = Boolean(cfg && cfg.url && cfg.publishableKey);

    if (supabaseConfigured) {
      if (!window.supabase || !window.SupabasePortfolioAdapter) {
        showSetupGate('The Supabase client could not load. Check the network connection and retry; no local mock edits are available on this hosted admin.', true);
        return;
      }
      var client = window.supabase.createClient(cfg.url, cfg.publishableKey);
      async function activateSupabase() {
        var adapter = new window.SupabasePortfolioAdapter(client, cfg);
        await adapter.init();
        service.adapter = adapter;
        if (modeChip) modeChip.innerHTML = '<i aria-hidden="true"></i>Connected to Supabase';
        if (signOutBtn) signOutBtn.hidden = false;
        if (authGate) authGate.hidden = true;
        await renderPage(labels[initialPage] ? initialPage : 'overview');
      }

      var sessionRes = await client.auth.getSession();
      if (sessionRes.data && sessionRes.data.session) {
        try { await activateSupabase(); } catch (err) { showSetupGate(err.message || 'Supabase could not initialize. Check the schema and site setup.'); }
      } else if (authGate) {
        authGate.hidden = false;
      }

      if (loginForm) {
        loginForm.addEventListener('submit', async function (e) {
          e.preventDefault();
          if (authError) authError.hidden = true;
          var fd = new FormData(loginForm);
          var res = await client.auth.signInWithPassword({ email: String(fd.get('email') || '').trim(), password: String(fd.get('password') || '') });
          if (res.error) {
            if (authError) { authError.textContent = res.error.message; authError.hidden = false; }
            return;
          }
          try { await activateSupabase(); toast('Signed in to Supabase.'); } catch (err) { if (authError) { authError.textContent = err.message; authError.hidden = false; } }
        });
      }
      if (signOutBtn) {
        signOutBtn.addEventListener('click', async function () {
          await client.auth.signOut();
          location.reload();
        });
      }
      return;
    }

    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      renderPage(labels[initialPage] ? initialPage : 'overview');
      return;
    }
    showSetupGate('Supabase is not configured for this hosted admin. Set the Project URL and publishable key in supabase-config.js, then create your owner account and apply the reviewed schema. Temporary mock editing is limited to localhost.', true);
  }
  bootstrapAdmin();
  window.addEventListener('hashchange', function () { var page = location.hash.slice(1); if (labels[page] && page !== currentPage) renderPage(page); });
})();
