// Inner-page helpers: keep content clear of the fixed header, and turn the
// contact form into a pre-filled email to Bill (the site has no form backend).
(function () {
  function syncHeaderHeight() {
    var header = document.getElementById('header');
    if (header && header.offsetHeight) {
      document.documentElement.style.setProperty('--sip-header', header.offsetHeight + 'px');
    }
  }
  syncHeaderHeight();
  window.addEventListener('load', syncHeaderHeight);
  window.addEventListener('resize', syncHeaderHeight);

  // Google Tag Manager events (GTM-W2J8GHPV). In GTM, add a Custom Event
  // trigger for each event name below to send it on to GA4 or Ads.
  //   book_call_click - a "Book a call" link to the Google Calendar booking page
  //   call_page_click - any link to the call page (contact.html)
  //   call_page_view  - the call page itself loaded (also counts direct visits)
  //   call_request_submit - the call request form on the call page was sent
  window.dataLayer = window.dataLayer || [];
  var page = (location.pathname.split('/').pop() || 'index.html');
  function track(event, link) {
    window.dataLayer.push({
      event: event,
      page_name: page,
      link_text: link ? (link.textContent || '').replace(/\s+/g, ' ').trim() : undefined,
      link_url: link ? link.href : undefined
    });
  }
  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href') || '';
    if (/calendar\.app\.google|calendar\.google\.com/.test(href)) {
      track('book_call_click', link);
    } else if (/(^|\/)contact\.html(?:[?#]|$)/.test(href)) {
      track('call_page_click', link);
    }
  });
  if (/^contact(\.html)?$/.test(page)) track('call_page_view');

  var form = document.getElementById('sip-contact-form');
  if (!form) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    track('call_request_submit');
    var data = new FormData(form);
    var get = function (key) { return (data.get(key) || '').toString().trim(); };
    var org = get('organization');
    var subject = '30 Minute Call Request' + (org ? ' - ' + org : '');
    var body = [
      'Name: ' + get('name'),
      'Organization: ' + org,
      'Email: ' + get('email'),
      'Phone: ' + get('phone'),
      'Facility type: ' + get('facility'),
      'Location: ' + get('location'),
      'Desired timing: ' + get('timing'),
      '',
      'Goals:',
      get('goals')
    ].join('\n');
    window.location.href = 'mailto:Bill@StadiaIP.com?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
    var status = document.getElementById('sip-form-status');
    if (status) {
      status.textContent = 'Your email app should open with this message ready to send. If it does not, email Bill@StadiaIP.com directly.';
    }
  });
})();
