(function (global) {
  'use strict';

  function clone(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  function isUuid(v) { return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(v || '')); }
  function genUuid() {
    if (global.crypto && typeof global.crypto.randomUUID === 'function') return global.crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  }
  async function seededUuid(scope, stableId) {
    if (!global.crypto || !global.crypto.subtle || typeof global.TextEncoder !== 'function') {
      throw new Error('This browser cannot create stable import IDs. Open the admin over HTTPS and try again.');
    }
    var bytes = new TextEncoder().encode(scope + ':' + stableId);
    var digest = new Uint8Array(await global.crypto.subtle.digest('SHA-256', bytes));
    var uuidBytes = digest.slice(0, 16);
    uuidBytes[6] = (uuidBytes[6] & 0x0f) | 0x50;
    uuidBytes[8] = (uuidBytes[8] & 0x3f) | 0x80;
    var hex = Array.from(uuidBytes).map(function (n) { return n.toString(16).padStart(2, '0'); }).join('');
    return hex.slice(0, 8) + '-' + hex.slice(8, 12) + '-' + hex.slice(12, 16) + '-' + hex.slice(16, 20) + '-' + hex.slice(20);
  }

  var COLLECTION_TO_KIND = {
    projects: 'project',
    profiles: 'portfolio_profile',
    customSections: 'custom_section',
    skills: 'skill',
    education: 'education',
    certifications: 'certification',
    experience: 'experience',
    achievements: 'achievement',
    socialLinks: 'social_link',
    siteLinks: 'site_link'
  };
  var KIND_TO_COLLECTION = Object.fromEntries(Object.entries(COLLECTION_TO_KIND).map(function (e) { return [e[1], e[0]]; }));

  function SupabasePortfolioAdapter(client, config) {
    this.client = client;
    this.config = config;
    this.isSupabase = true;
    this.siteId = null;
    this.draftRevisionId = null;
    this.publishedRevisionId = null;
    this.collections = {
      projects: [], profiles: [], profileProjects: [], skills: [], profileSkills: [],
      skillCategories: [], certifications: [], education: [], experience: [],
      achievements: [], media: [], customSections: [], socialLinks: [], siteLinks: []
    };
    this.singletons = { profile: {}, homepage: {}, footer: {}, resume: {} };
    this.publishedSnapshot = null;
    this.history = [];
    this.dirty = false;
  }

  SupabasePortfolioAdapter.prototype.init = async function () {
    var siteRes = await this.client.from('portfolio_sites').select('id, slug, published_revision_id').eq('slug', this.config.siteSlug).single();
    if (siteRes.error) throw new Error(siteRes.error.message || 'Could not load portfolio site.');
    this.siteId = siteRes.data.id;
    this.publishedRevisionId = siteRes.data.published_revision_id;

    var draftRes = await this.client.rpc('create_draft_revision', { p_site_id: this.siteId });
    if (draftRes.error) throw new Error(draftRes.error.message || 'Could not initialize draft revision.');
    this.draftRevisionId = draftRes.data;

    await this.reloadFromServer();
    return this;
  };

  SupabasePortfolioAdapter.prototype._loadRevision = async function (revisionId) {
    var cols = {
      projects: [], profiles: [], profileProjects: [], skills: [], profileSkills: [],
      skillCategories: [], certifications: [], education: [], experience: [],
      achievements: [], media: [], customSections: [], socialLinks: [], siteLinks: []
    };
    var sings = { profile: {}, homepage: {}, footer: {}, resume: {} };
    if (!revisionId) return { collections: cols, singletons: sings };

    var itemsRes = await this.client.from('content_item_revisions').select('*').eq('site_id', this.siteId).eq('revision_id', revisionId).order('sort_order', { ascending: true });
    if (itemsRes.error) throw itemsRes.error;
    (itemsRes.data || []).forEach(function (row) {
      var col = KIND_TO_COLLECTION[row.kind];
      if (!col) return;
      var item = Object.assign({}, row.payload, {
        id: row.item_id,
        slug: row.slug || (row.payload && row.payload.slug),
        order: row.sort_order,
        visible: row.visible
      });
      cols[col].push(item);
    });

    var projAssignRes = await this.client.from('profile_project_assignments').select('*').eq('site_id', this.siteId).eq('revision_id', revisionId).order('sort_order', { ascending: true });
    if (projAssignRes.error) throw projAssignRes.error;
    cols.profileProjects = (projAssignRes.data || []).map(function (r) {
      return { id: r.id, profileId: r.profile_id, projectId: r.project_id, order: r.sort_order, presentation: r.presentation, visible: r.visible };
    });

    var skillAssignRes = await this.client.from('profile_skill_assignments').select('*').eq('site_id', this.siteId).eq('revision_id', revisionId).order('sort_order', { ascending: true });
    if (skillAssignRes.error) throw skillAssignRes.error;
    cols.profileSkills = (skillAssignRes.data || []).map(function (r) {
      return { id: r.id, profileId: r.profile_id, skillId: r.skill_id, order: r.sort_order, visible: r.visible };
    });

    var settingsRes = await this.client.from('site_revision_settings').select('*').eq('site_id', this.siteId).eq('revision_id', revisionId);
    if (settingsRes.error) throw settingsRes.error;
    (settingsRes.data || []).forEach(function (r) { sings[r.setting_key] = r.payload || {}; });

    var mediaRes = await this.client.from('media_assets').select('*').eq('site_id', this.siteId).order('created_at', { ascending: false });
    if (!mediaRes.error && mediaRes.data) {
      var self = this;
      cols.media = await Promise.all(mediaRes.data.map(async function (m) {
        var signed = await self.client.storage.from(self.config.bucket).createSignedUrl(m.storage_path, 3600);
        return {
          id: m.id, name: m.file_name, type: m.mime_type, size: m.byte_size,
          width: m.width || 0, height: m.height || 0, storagePath: m.storage_path,
          url: (signed.data && signed.data.signedUrl) || '', isTemporary: false,
          createdAt: new Date(m.created_at).getTime()
        };
      }));
    }

    cols.skillCategories = Array.from(new Set(cols.skills.map(function (s) { return s.category || 'Other'; }))).map(function (name, idx) {
      return { id: 'cat-' + idx, name: name, order: idx };
    });

    return { collections: cols, singletons: sings };
  };

  SupabasePortfolioAdapter.prototype.reloadFromServer = async function () {
    var draftData = await this._loadRevision(this.draftRevisionId);
    this.collections = draftData.collections;
    this.singletons = draftData.singletons;
    this.publishedSnapshot = this.publishedRevisionId ? await this._loadRevision(this.publishedRevisionId) : clone(draftData);
    this.dirty = false;
  };

  SupabasePortfolioAdapter.prototype.importInitialContent = async function (snapshot) {
    if (!this.siteId || !this.draftRevisionId) throw new Error('The Supabase draft is not ready.');
    if (!snapshot || !snapshot.collections || !snapshot.singletons) throw new Error('The bundled portfolio content is unavailable.');
    if (Number((this.singletons.homepage || {})._portfolioSeedVersion) === 1) return false;

    var source = snapshot.collections;
    var allowedCollections = ['projects', 'profiles', 'customSections', 'skills', 'education', 'certifications', 'experience', 'achievements', 'socialLinks', 'siteLinks'];
    var records = [];
    allowedCollections.forEach(function (collection) {
      (source[collection] || []).forEach(function (record, index) {
        records.push({ collection: collection, source: record, index: index });
      });
    });
    var idMap = new Map();
    var identities = await Promise.all(records.map(async function (entry) {
      var kind = COLLECTION_TO_KIND[entry.collection];
      var stableSourceId = entry.source.id || (entry.source.slug || entry.source.title || entry.source.name || String(entry.index));
      var id = await seededUuid(this.siteId + ':' + kind, stableSourceId);
      idMap.set(entry.collection + ':' + entry.source.id, id);
      return { id: id, site_id: this.siteId, kind: kind };
    }, this));

    // A content marker makes the import a one-time, explicit operation. Stable IDs
    // and upserts make retries safe if a network interruption occurs mid-import.
    var revisions = await Promise.all(records.map(async function (entry) {
      var kind = COLLECTION_TO_KIND[entry.collection];
      var stableSourceId = entry.source.id || (entry.source.slug || entry.source.title || entry.source.name || String(entry.index));
      var id = idMap.get(entry.collection + ':' + entry.source.id) || await seededUuid(this.siteId + ':' + kind, stableSourceId);
      var payload = clone(entry.source);
      delete payload.id; delete payload.order; delete payload.visible;
      return {
        site_id: this.siteId, revision_id: this.draftRevisionId, item_id: id, kind: kind,
        slug: entry.source.slug || null, sort_order: Number(entry.source.order) || 0,
        visible: entry.source.visible !== false, payload: payload
      };
    }, this));

    var profileId = function (id) { return idMap.get('profiles:' + id); };
    var projectId = function (id) { return idMap.get('projects:' + id); };
    var skillId = function (id) { return idMap.get('skills:' + id); };
    var projectAssignments = (source.profileProjects || []).map(function (row) {
      return { site_id: this.siteId, revision_id: this.draftRevisionId, profile_id: profileId(row.profileId), project_id: projectId(row.projectId), sort_order: Number(row.order) || 0, presentation: row.presentation === 'featured' ? 'featured' : 'extra', visible: row.visible !== false };
    }, this);
    var skillAssignments = (source.profileSkills || []).map(function (row) {
      return { site_id: this.siteId, revision_id: this.draftRevisionId, profile_id: profileId(row.profileId), skill_id: skillId(row.skillId), sort_order: Number(row.order) || 0, visible: row.visible !== false };
    }, this);
    if (projectAssignments.some(function (row) { return !row.profile_id || !row.project_id; }) || skillAssignments.some(function (row) { return !row.profile_id || !row.skill_id; })) {
      throw new Error('A profile assignment refers to missing bundled content; import stopped before writing.');
    }
    var singletonRows = Object.keys(snapshot.singletons).map(function (key) {
      var value = clone(snapshot.singletons[key]) || {};
      if (key === 'homepage') {
        if (value.activeProfileId) value.activeProfileId = profileId(value.activeProfileId) || value.activeProfileId;
        value._portfolioSeedVersion = 1;
      }
      return { site_id: this.siteId, revision_id: this.draftRevisionId, setting_key: key, payload: value };
    }, this);

    var identityRes = await this.client.from('content_items').upsert(identities, { onConflict: 'id', ignoreDuplicates: true });
    if (identityRes.error) throw new Error(identityRes.error.message || 'Could not prepare portfolio content identities.');
    var revisionRes = await this.client.from('content_item_revisions').upsert(revisions, { onConflict: 'revision_id,item_id' });
    if (revisionRes.error) throw new Error(revisionRes.error.message || 'Could not import portfolio content.');
    if (projectAssignments.length) {
      var projectRes = await this.client.from('profile_project_assignments').upsert(projectAssignments, { onConflict: 'revision_id,profile_id,project_id' });
      if (projectRes.error) throw new Error(projectRes.error.message || 'Could not import project profile assignments.');
    }
    if (skillAssignments.length) {
      var skillRes = await this.client.from('profile_skill_assignments').upsert(skillAssignments, { onConflict: 'revision_id,profile_id,skill_id' });
      if (skillRes.error) throw new Error(skillRes.error.message || 'Could not import profile skill assignments.');
    }
    var settingsRes = await this.client.from('site_revision_settings').upsert(singletonRows, { onConflict: 'revision_id,setting_key' });
    if (settingsRes.error) throw new Error(settingsRes.error.message || 'Could not import portfolio settings.');
    await this.reloadFromServer();
    this.history.unshift({ title: 'Current portfolio content', collection: 'preview', action: 'Imported to draft', at: Date.now() });
    return true;
  };

  SupabasePortfolioAdapter.prototype.snapshot = function (source) {
    return clone(source === 'published' ? (this.publishedSnapshot || { collections: this.collections, singletons: this.singletons }) : { collections: this.collections, singletons: this.singletons });
  };

  SupabasePortfolioAdapter.prototype.workflowStatus = function () {
    var current = JSON.stringify({ collections: this.collections, singletons: this.singletons });
    var published = JSON.stringify(this.publishedSnapshot || {});
    var collections = this.collections || {};
    var hasContent = Object.keys(collections).some(function(k){return Array.isArray(collections[k]) && k !== 'media' && collections[k].length > 0;});
    var changed = this.publishedRevisionId ? current !== published : hasContent;
    return { unsaved: this.dirty, draft: changed, changed: changed, canDiscard: Boolean(this.publishedRevisionId) };
  };

  SupabasePortfolioAdapter.prototype.saveDraft = async function () {
    this.dirty = false;
    this.history.unshift({ title: 'Supabase draft', collection: 'preview', action: 'Saved draft', at: Date.now() });
    return this.workflowStatus();
  };

  SupabasePortfolioAdapter.prototype.publishDraft = async function () {
    var res = await this.client.rpc('publish_portfolio_revision', { p_revision_id: this.draftRevisionId });
    if (res.error) throw new Error(res.error.message || 'Could not publish revision.');
    this.publishedRevisionId = res.data;
    var nextDraft = await this.client.rpc('create_draft_revision', { p_site_id: this.siteId });
    if (nextDraft.error) throw new Error(nextDraft.error.message || 'Published, but could not open next draft.');
    this.draftRevisionId = nextDraft.data;
    await this.reloadFromServer();
    this.history.unshift({ title: 'Portfolio', collection: 'preview', action: 'Published to Supabase', at: Date.now() });
    return this.workflowStatus();
  };

  SupabasePortfolioAdapter.prototype.discardDraft = async function () {
    if (!this.publishedRevisionId) throw new Error('No published revision exists yet to restore.');
    var delRes = await this.client.from('site_revisions').delete().eq('id', this.draftRevisionId).eq('site_id', this.siteId);
    if (delRes.error) throw new Error(delRes.error.message || 'Could not discard draft.');
    var nextDraft = await this.client.rpc('create_draft_revision', { p_site_id: this.siteId });
    if (nextDraft.error) throw new Error(nextDraft.error.message || 'Could not recreate draft.');
    this.draftRevisionId = nextDraft.data;
    await this.reloadFromServer();
    this.history.unshift({ title: 'Supabase draft', collection: 'preview', action: 'Discarded draft', at: Date.now() });
    return this.workflowStatus();
  };

  SupabasePortfolioAdapter.prototype.list = async function (collection) {
    return (this.collections[collection] || []).slice().sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
  };

  SupabasePortfolioAdapter.prototype.get = async function (collection, id) {
    return (this.collections[collection] || []).find(function (item) { return item.id === id; }) || null;
  };

  SupabasePortfolioAdapter.prototype.create = async function (collection, record) {
    // Helper to link media assets to the current draft revision
    const linkRevisionMedia = async (assetId, role, itemId, sortOrder = 0, altText = '') => {
      return await this.client.from('revision_media').insert({
        site_id: this.siteId,
        revision_id: this.draftRevisionId,
        asset_id: assetId,
        item_id: itemId || null,
        role: role,
        sort_order: sortOrder,
        alt_text: altText
      }).select().single();
    };

    if (collection === 'skillCategories') {
      var cat = Object.assign({ id: 'cat-' + genUuid().slice(0, 8) }, record);
      this.collections.skillCategories.push(cat);
      return cat;
    }
    var itemId = isUuid(record.id) ? record.id : genUuid();
    if (collection === 'profileProjects') {
      var pr = await this.client.from('profile_project_assignments').insert({
        id: itemId, site_id: this.siteId, revision_id: this.draftRevisionId,
        profile_id: record.profileId, project_id: record.projectId,
        sort_order: record.order || 0, presentation: record.presentation || 'extra', visible: record.visible !== false
      }).select().single();
      if (pr.error) throw pr.error;
      var createdProjRel = { id: pr.data.id, profileId: pr.data.profile_id, projectId: pr.data.project_id, order: pr.data.sort_order, presentation: pr.data.presentation, visible: pr.data.visible };
      this.collections.profileProjects.push(createdProjRel);
      return createdProjRel;
    }
    if (collection === 'profileSkills') {
      var sr = await this.client.from('profile_skill_assignments').insert({
        id: itemId, site_id: this.siteId, revision_id: this.draftRevisionId,
        profile_id: record.profileId, skill_id: record.skillId,
        sort_order: record.order || 0, visible: record.visible !== false
      }).select().single();
      if (sr.error) throw sr.error;
      var createdSkillRel = { id: sr.data.id, profileId: sr.data.profile_id, skillId: sr.data.skill_id, order: sr.data.sort_order, visible: sr.data.visible };
      this.collections.profileSkills.push(createdSkillRel);
      return createdSkillRel;
    }
    var kind = COLLECTION_TO_KIND[collection];
    if (!kind) throw new Error('Unsupported collection: ' + collection);
    var ci = await this.client.from('content_items').insert({ id: itemId, site_id: this.siteId, kind: kind });
    if (ci.error) throw ci.error;
    var payload = clone(record);
    delete payload.id; delete payload.order; delete payload.visible;
    var cir = await this.client.from('content_item_revisions').insert({
      site_id: this.siteId, revision_id: this.draftRevisionId, item_id: itemId, kind: kind,
      slug: record.slug || null, sort_order: record.order || 0, visible: record.visible !== false, payload: payload
    }).select().single();
    if (cir.error) throw cir.error;
    var created = Object.assign({}, payload, { id: itemId, order: cir.data.sort_order, visible: cir.data.visible });
    this.collections[collection].push(created);
    this.history.unshift({ title: created.title || created.name || 'New content', collection: collection, action: 'Added', at: Date.now() });

    // Media linking for supported roles
    // Project cover and screenshots
    if (collection === 'projects') await this._syncProjectMedia(created);
    // Certification credential asset
    if (collection === 'certifications') {
      if (created.credentialAsset && created.credentialAsset.mediaId) {
        await linkRevisionMedia(created.credentialAsset.mediaId, 'certificate', itemId);
      }
    }
    // Custom sections image
    if (collection === 'customSections') {
      if (created.image && created.image.mediaId) {
        await linkRevisionMedia(created.image.mediaId, 'custom_section_image', itemId);
      }
    }
    // Resume asset (singleton) handled elsewhere
    return created;
  };

  // Link existing project media to the draft revision. Historical/published references remain intact.
  SupabasePortfolioAdapter.prototype._syncProjectMedia = async function(project) {
    var wanted = [];
    if (project.cover && project.cover.mediaId) wanted.push({assetId:project.cover.mediaId,role:'project_cover',order:0,alt:project.title+' cover'});
    (project.screenshots || []).forEach(function(shot,index){if(shot.mediaId)wanted.push({assetId:shot.mediaId,role:'project_screenshot',order:index,alt:shot.name||project.title+' screenshot'});});
    var result = await this.client.from('revision_media').select('id,asset_id,role,sort_order').eq('site_id',this.siteId).eq('revision_id',this.draftRevisionId).eq('item_id',project.id).in('role',['project_cover','project_screenshot']);
    if(result.error)throw result.error;
    var existing=result.data||[], keep=new Set();
    for(var i=0;i<wanted.length;i++){
      var w=wanted[i], found=existing.find(function(row){return row.asset_id===w.assetId&&row.role===w.role&&!keep.has(row.id);});
      if(found){
        if(found.sort_order!==w.order){var up=await this.client.from('revision_media').update({sort_order:w.order,alt_text:w.alt}).eq('id',found.id).eq('revision_id',this.draftRevisionId);if(up.error)throw up.error;}
        keep.add(found.id);
      }else{
        var ins=await this._linkRevisionMedia(w.assetId,w.role,project.id,w.order,w.alt);keep.add(ins.data.id);
      }
    }
    var obsolete=existing.filter(function(row){return !keep.has(row.id)}).map(function(row){return row.id});
    if(obsolete.length){var del=await this.client.from('revision_media').delete().eq('site_id',this.siteId).eq('revision_id',this.draftRevisionId).in('id',obsolete);if(del.error)throw del.error;}
  };

  SupabasePortfolioAdapter.prototype.update = async function (collection, id, changes) {
    var existing = await this.get(collection, id);
    if (!existing) throw new Error('This item could not be found.');
    Object.assign(existing, changes);
    if (collection === 'skillCategories') return existing;
    if (collection === 'profileProjects') {
      var pr = await this.client.from('profile_project_assignments').update({
        sort_order: existing.order || 0, presentation: existing.presentation || 'extra', visible: existing.visible !== false
      }).eq('id', id).eq('site_id', this.siteId).eq('revision_id', this.draftRevisionId);
      if (pr.error) throw pr.error;
      return existing;
    }
    if (collection === 'profileSkills') {
      var sr = await this.client.from('profile_skill_assignments').update({
        sort_order: existing.order || 0, visible: existing.visible !== false
      }).eq('id', id).eq('site_id', this.siteId).eq('revision_id', this.draftRevisionId);
      if (sr.error) throw sr.error;
      return existing;
    }
    var payload = clone(existing);
    delete payload.id; delete payload.order; delete payload.visible;
    var cir = await this.client.from('content_item_revisions').update({
      slug: existing.slug || null, sort_order: existing.order || 0, visible: existing.visible !== false, payload: payload
    }).eq('site_id', this.siteId).eq('revision_id', this.draftRevisionId).eq('item_id', id);
    if (cir.error) throw cir.error;
    if (collection === 'projects' && ('cover' in changes || 'screenshots' in changes)) await this._syncProjectMedia(existing);
    this.history.unshift({ title: existing.title || existing.name || 'Content', collection: collection, action: 'Updated', at: Date.now() });
    return existing;
  };

  SupabasePortfolioAdapter.prototype.remove = async function (collection, id) {
    var list = this.collections[collection] || [];
    var idx = list.findIndex(function (x) { return x.id === id; });
    if (idx < 0) throw new Error('This item could not be found.');
    var removed = list.splice(idx, 1)[0];
    if (collection === 'skillCategories') return removed;
    if (collection === 'profileProjects') {
      var pr = await this.client.from('profile_project_assignments').delete().eq('id', id).eq('site_id', this.siteId).eq('revision_id', this.draftRevisionId);
      if (pr.error) throw pr.error;
      return removed;
    }
    if (collection === 'profileSkills') {
      var sr = await this.client.from('profile_skill_assignments').delete().eq('id', id).eq('site_id', this.siteId).eq('revision_id', this.draftRevisionId);
      if (sr.error) throw sr.error;
      return removed;
    }
    var cir = await this.client.from('content_item_revisions').delete().eq('site_id', this.siteId).eq('revision_id', this.draftRevisionId).eq('item_id', id);
    if (cir.error) throw cir.error;
    this.history.unshift({ title: removed.title || removed.name || 'Content', collection: collection, action: 'Removed', at: Date.now() });
    return removed;
  };

  SupabasePortfolioAdapter.prototype.duplicate = async function (collection, id) {
    var orig = await this.get(collection, id);
    if (!orig) throw new Error('This item could not be found.');
    var copy = clone(orig);
    delete copy.id;
    copy.title = (orig.title || orig.name || 'Item') + ' copy';
    if (orig.name) copy.name = orig.name + ' copy';
    if (collection === 'projects') copy.status = 'draft';
    return this.create(collection, copy);
  };

  SupabasePortfolioAdapter.prototype.move = async function (collection, id, delta) {
    var list = await this.list(collection);
    var index = list.findIndex(function (item) { return item.id === id; });
    var next = index + delta;
    if (index < 0 || next < 0 || next >= list.length) return false;
    var firstOrder = list[index].order != null ? list[index].order : index;
    var secondOrder = list[next].order != null ? list[next].order : next;
    if (firstOrder === secondOrder) secondOrder = next;
    await this.update(collection, list[index].id, { order: secondOrder });
    await this.update(collection, list[next].id, { order: firstOrder });
    return true;
  };

  SupabasePortfolioAdapter.prototype.getSingleton = async function (key) { return this.singletons[key]; };

// Internal helper to link a media asset to the current draft revision
SupabasePortfolioAdapter.prototype._linkRevisionMedia = async function (assetId, role, itemId, sortOrder = 0, altText = '') {
  var res = await this.client.from('revision_media').insert({
    site_id: this.siteId,
    revision_id: this.draftRevisionId,
    asset_id: assetId,
    item_id: itemId || null,
    role: role,
    sort_order: sortOrder,
    alt_text: altText
  }).select().single();
  if (res.error) throw res.error;
  return res;
};

  SupabasePortfolioAdapter.prototype.setSingleton = async function (key, value) {
    this.singletons[key] = value;
    var res = await this.client.from('site_revision_settings').upsert({
      site_id: this.siteId, revision_id: this.draftRevisionId, setting_key: key, payload: value
    }, { onConflict: 'revision_id,setting_key' });
    if (res.error) throw res.error;
    this.history.unshift({ title: key, collection: key, action: 'Updated', at: Date.now() });
    return value;
  };

  // Store a role PDF as a private asset referenced only by the current draft.
  SupabasePortfolioAdapter.prototype.setRoleResume = async function (profile, file) {
    if (!profile || !profile.id || !profile.slug) throw new Error('Choose a career page first.');
    var previous = clone(this.singletons.resume || {});
    var old = (previous.roles || {})[profile.slug];
    var asset = (await this.addMedia([file]))[0];
    var ref = await this._linkRevisionMedia(asset.id, 'resume', profile.id, 0, profile.name + ' résumé');
    var next = clone(previous);
    next.roles = next.roles || {};
    next.roles[profile.slug] = { assetId: asset.id, fileName: asset.name, updatedAt: new Date().toISOString() };
    try { await this.setSingleton('resume', next); }
    catch (error) {
      this.singletons.resume = previous;
      await this.client.from('revision_media').delete().eq('site_id', this.siteId).eq('revision_id', this.draftRevisionId).eq('id', ref.data.id);
      throw error;
    }
    // Remove old draft reference, not the prior published asset or historical revision.
    if (old && old.assetId) {
      var removal = await this.client.from('revision_media').delete().eq('site_id', this.siteId).eq('revision_id', this.draftRevisionId).eq('item_id', profile.id).eq('role','resume').eq('asset_id',old.assetId);
      if (removal.error) throw new Error('CV saved to draft; previous draft asset could not be unlinked. Review before publishing.');
    }
    return asset;
  };

  SupabasePortfolioAdapter.prototype.recent = async function () { return this.history.slice(0, 8); };

  SupabasePortfolioAdapter.prototype.addMedia = async function (files) {
    var self = this;
    var user = (await this.client.auth.getUser()).data.user;
    if (!user) throw new Error('Sign in required to upload media.');
    var added = [];
    for (var i = 0; i < files.length; i++) {
      var file = files[i];
      var assetId = genUuid();
      var safeName = String(file.name || 'asset').replace(/[^a-z0-9._-]+/gi, '-');
      var storagePath = this.siteId + '/' + assetId + '/' + safeName;
      var up = await this.client.storage.from(this.config.bucket).upload(storagePath, file, { contentType: file.type, upsert: false });
      if (up.error) throw up.error;
      var ins = await this.client.from('media_assets').insert({
        id: assetId, site_id: this.siteId, storage_path: storagePath,
        file_name: file.name, mime_type: file.type, byte_size: file.size, created_by: user.id
      }).select().single();
      if (ins.error) throw ins.error;
      var signed = await this.client.storage.from(this.config.bucket).createSignedUrl(storagePath, 3600);
      var item = {
        id: assetId, name: file.name, type: file.type, size: file.size, width: 0, height: 0,
        storagePath: storagePath, url: (signed.data && signed.data.signedUrl) || '', isTemporary: false, createdAt: Date.now()
      };
      self.collections.media.unshift(item);
      added.push(item);
    }
    return added;
  };

  SupabasePortfolioAdapter.prototype.replaceMedia = async function (id, file) {
    await this.removeMedia(id);
    return (await this.addMedia([file]))[0];
  };

  SupabasePortfolioAdapter.prototype.removeMedia = async function (id) {
    var item = await this.get('media', id);
    if (!item) throw new Error('This media item could not be found.');
    var delRow = await this.client.from('media_assets').delete().eq('id', id).eq('site_id', this.siteId);
    if (delRow.error) throw new Error(delRow.error.message || 'Cannot delete media referenced by published revision.');
    if (item.storagePath) await this.client.storage.from(this.config.bucket).remove([item.storagePath]);
    this.collections.media = this.collections.media.filter(function (m) { return m.id !== id; });
    return item;
  };

  global.SupabasePortfolioAdapter = SupabasePortfolioAdapter;
})(window);
