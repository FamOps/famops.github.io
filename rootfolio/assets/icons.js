/* Rootfolio Official Soft Duotone SVG Icon Hydrator for FamOps Website */
(function () {
  var ICONS = {
    grove: '<ellipse cx="12" cy="19.5" rx="7.5" ry="2.2" fill="#246B3E" fill-opacity="0.18" stroke="currentColor" stroke-width="1.7"/><path d="M12 19V11M12 13.5 8.5 10.5M12 13 15.5 10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="7.5" r="3" fill="#5FA866" fill-opacity="0.28" stroke="currentColor" stroke-width="1.7"/><circle cx="16.5" cy="9.5" r="1.8" fill="#F59E0B" stroke="none"/>',
    story: '<path d="M4.5 6.5C4.5 5.67 5.17 5 6 5h4.2c1 0 1.8.8 1.8 1.8V19c-.7-.6-1.6-1-2.6-1H6c-.83 0-1.5-.67-1.5-1.5v-10Z" fill="#246B3E" fill-opacity="0.14" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M19.5 6.5c0-.83-.67-1.5-1.5-1.5h-4.2c-1 0-1.8.8-1.8 1.8V19c.7-.6 1.6-1 2.6-1H18c.83 0 1.5-.67 1.5-1.5v-10Z" fill="#246B3E" fill-opacity="0.08" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>',
    pet: '<circle cx="7.5" cy="9.5" r="1.8" fill="#F59E0B" fill-opacity="0.32" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="7.5" r="1.8" fill="#F59E0B" fill-opacity="0.32" stroke="currentColor" stroke-width="1.6"/><circle cx="16.5" cy="9.5" r="1.8" fill="#F59E0B" fill-opacity="0.32" stroke="currentColor" stroke-width="1.6"/><path d="M8.2 16.6c0-2.2 1.7-3.8 3.8-3.8s3.8 1.6 3.8 3.8c0 1.4-1.1 2.4-2.5 2.4-.7 0-1.3-.3-1.3-.3s-.6.3-1.3.3c-1.4 0-2.5-1-2.5-2.4Z" fill="#F59E0B" fill-opacity="0.24" stroke="currentColor" stroke-width="1.7"/>',
    shield: '<path d="M12 3.8 18.5 6.5v5.2c0 4.3-2.8 7.5-6.5 8.8-3.7-1.3-6.5-4.5-6.5-8.8V6.5L12 3.8Z" fill="#246B3E" fill-opacity="0.18" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="m9.2 12.1 2 2 3.8-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    lock: '<rect x="5.5" y="10.5" width="13" height="9" rx="2.5" fill="#6D28D9" fill-opacity="0.18" stroke="currentColor" stroke-width="1.75"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>',
    ai: '<path d="m12 3.5 1.8 4.7 4.7 1.8-4.7 1.8L12 16.5l-1.8-4.7-4.7-1.8 4.7-1.8L12 3.5Z" fill="#F59E0B" fill-opacity="0.26" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="18" cy="18" r="1.5" fill="currentColor"/>',
    vault: '<path d="M7 18.5h10.5a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.7-1.2A3.8 3.8 0 0 0 7 18.5Z" fill="#0284C7" fill-opacity="0.14" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M10.2 14.5h3.6v2.5h-3.6z" fill="currentColor"/>',
    ring: '<circle cx="12" cy="12" r="8" fill="#7B5840" fill-opacity="0.14" stroke="currentColor" stroke-width="1.75"/><circle cx="12" cy="12" r="4.8" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.5 2"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/>',
    p2p: '<circle cx="6.5" cy="12" r="2.5" fill="#246B3E" fill-opacity="0.2" stroke="currentColor" stroke-width="1.7"/><circle cx="17.5" cy="7" r="2.5" fill="#246B3E" fill-opacity="0.2" stroke="currentColor" stroke-width="1.7"/><circle cx="17.5" cy="17" r="2.5" fill="#246B3E" fill-opacity="0.2" stroke="currentColor" stroke-width="1.7"/><path d="M8.8 11 15.2 8M8.8 13l6.4 3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5" fill="#246B3E" fill-opacity="0.14" stroke="currentColor" stroke-width="1.75"/><path d="m5 7 7 5.5L19 7" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>',
    help: '<circle cx="12" cy="12" r="8.5" fill="#246B3E" fill-opacity="0.14" stroke="currentColor" stroke-width="1.75"/><path d="M9.6 9.5a2.5 2.5 0 0 1 4.7 1.1c0 1.6-2.3 2.1-2.3 3.4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><circle cx="12" cy="17" r="1" fill="currentColor"/>'
  };
  document.querySelectorAll('[data-rf-icon]').forEach(function (el) {
    var key = el.getAttribute('data-rf-icon');
    var size = el.getAttribute('data-size') || '18';
    if (ICONS[key]) {
      el.innerHTML = '<svg class="rf-site-icon" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" aria-hidden="true">' + ICONS[key] + '</svg>';
    }
  });
})();
