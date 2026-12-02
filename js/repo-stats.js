// Fills the repo badge in a project post's hero (_includes/repo-stats.html) from
// the GitHub and npm APIs. One segment per question, in this order:
//   which repo (static) → how popular (stars) → is it used (npm installs/month)
//   → is it alive (latest release, else "updated N ago" if within six months)
// Each segment appears only when it says something worth saying. Unauthenticated GitHub allows 60 requests an hour
// per IP, which a shared office or mobile network can use up, so when GitHub
// refuses, the same numbers come from shields.io's JSON badges (cached on their
// side, no per-visitor limit). Answers are cached in localStorage for an hour and
// a stale copy is used when a request fails. Anything still missing is left out.
(function () {
  var row = document.querySelector('.repo-stats[data-repo]');
  if (!row) return;

  var repo = row.getAttribute('data-repo');
  var npm = row.getAttribute('data-npm');
  var TTL = 60 * 60 * 1000;

  function cached(url) {
    var key = 'repo-stats:' + url;
    var hit = null;
    try { hit = JSON.parse(localStorage.getItem(key)); } catch (e) {}
    if (hit && Date.now() - hit.t < TTL) return Promise.resolve(hit.v);
    return fetch(url, { headers: { Accept: 'application/json' } })
      .then(function (r) {
        // 404 is an answer (e.g. no releases): cache it as null
        if (r.status === 404) return null;
        if (!r.ok) throw new Error(r.status);
        return r.json();
      })
      .then(function (v) {
        try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {}
        return v;
      })
      .catch(function () { return hit ? hit.v : null; });
  }

  var gh = 'https://api.github.com/repos/' + repo;
  var repoUrl = 'https://github.com/' + repo;

  // Normalised: { stars, release: {tag, url}, pushed }
  function fromGitHub() {
    return Promise.all([cached(gh), cached(gh + '/releases/latest')]).then(function (res) {
      var r = res[0], rel = res[1];
      if (!r) return null;
      return {
        stars: r.stargazers_count,
        release: rel && rel.tag_name ? { tag: rel.tag_name, url: rel.html_url } : null,
        pushed: r.pushed_at
      };
    });
  }

  // shields.io has no exact push date, so the fallback shows releases only
  function fromShields() {
    var badge = function (path) {
      return cached('https://img.shields.io/github/' + path + '/' + repo + '.json');
    };
    return Promise.all([badge('stars'), badge('v/release')]).then(function (b) {
      var stars = b[0] && /^\d+$/.test(b[0].value) ? +b[0].value : null;
      if (stars === null) return null;
      var rel = b[1] && b[1].color !== 'lightgrey' && /^v?\d/.test(b[1].message) ? b[1].message : null;
      return { stars: stars, release: rel ? { tag: rel, url: repoUrl + '/releases/latest' } : null, pushed: null };
    });
  }

  var stats = fromGitHub().then(function (d) { return d || fromShields(); });
  var downloads = npm ? cached('https://api.npmjs.org/downloads/point/last-month/' + npm) : Promise.resolve(null);

  var STAR = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95z"/></svg>';

  var fmt = new Intl.NumberFormat('en-AU', { notation: 'compact', maximumFractionDigits: 1 });

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function seg(html, href, label, mod) {
    var cls = 'repo-stats__seg' + (mod ? ' repo-stats__seg--' + mod : '');
    var aria = label ? ' aria-label="' + esc(label) + '"' : '';
    return '<a class="' + cls + '" href="' + esc(href) + '" target="_blank" rel="noopener"' + aria + '>' + html + '</a>';
  }

  // "today", "3 days ago", "2 weeks ago"; null past six months, where an
  // "updated" date reads as abandoned rather than active
  function recency(iso) {
    var days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
    if (isNaN(days) || days > 183) return null;
    if (days < 1) return 'today';
    if (days < 2) return 'yesterday';
    if (days < 14) return days + ' days ago';
    if (days < 60) return Math.floor(days / 7) + ' weeks ago';
    return Math.floor(days / 30) + ' months ago';
  }

  Promise.all([stats, downloads]).then(function (res) {
    var d = res[0] || {}, dl = res[1];
    var out = [];

    if (d.stars > 0) {
      out.push(seg(STAR + fmt.format(d.stars), repoUrl + '/stargazers', d.stars + ' stars on GitHub', 'stars'));
    }
    if (dl && dl.downloads > 0) {
      out.push(seg(fmt.format(dl.downloads) + ' installs/mo', 'https://www.npmjs.com/package/' + npm,
        dl.downloads + ' npm installs last month'));
    }
    var when = d.pushed && recency(d.pushed);
    if (d.release) {
      out.push(seg(esc(d.release.tag), d.release.url, 'Latest release ' + d.release.tag));
    } else if (when) {
      out.push(seg('updated ' + when, repoUrl + '/commits', 'Last updated ' + when));
    }

    if (out.length) {
      row.insertAdjacentHTML('beforeend', out.join(''));
      row.classList.add('is-loaded');
    }
  });
})();
