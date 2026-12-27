// Where the viewer finds prototypes. The API tokens are made in the CloudKit Console
// (see docs/web-links.md). They are meant to be public: they only let a page read what
// anyone may read, and every prototype there is sealed with a key that is only in its link.
window.flowboardLinks = {
  container: 'iCloud.com.amsrak.flowboard',
  tokens: { production: '', development: '' },
  report: 'https://github.com/Amsrak/flowboard-plugin/issues/new',
};
