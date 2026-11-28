(function (global) {
  'use strict';
  /**
   * Public Supabase client configuration (Phase 2).
   * Only the Project URL and Publishable (anon) key belong here.
   * NEVER place a service_role or secret key in browser code.
   *
   * Leave `url` and `publishableKey` empty to keep running in local session mode.
   */
  global.PORTFOLIO_SUPABASE_CONFIG = {
    url: 'https://yzxlyuaohtbskeregmpp.supabase.co',
    publishableKey: 'sb_publishable_mIYOUqtfNfowYsED4Jgaeg_B7WiALxQ',
    siteSlug: 'abdullah',
    bucket: 'portfolio-assets'
  };
})(window);
