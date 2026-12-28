// Only public page names cross the boundary into the analytics frame.
const pages = 'https://xuyuanbo159357-netizen.github.io';
const studio = 'https://oxfordaqa-physics-studio.vercel.app';
const routes = new Set([
  'home', 'select', 'exam', 'result', 'papers', 'wrong', 'wrong-edit',
  'profile', 'teacher', 'student', 'classroom', 'assignment', 'privacy'
]);

function pageName() {
  const path = location.pathname;
  if (path === '/maps/u1-atlas.html') return 'maps';
  if (path === '/' || path === '/index.html') {
    const route = location.hash.replace(/^#\/?/, '').split(/[/?]/)[0];
    return routes.has(route) ? route : 'home';
  }
  if (/^\/(notes|maps)\/[a-f0-9]{18}\.html$/.test(path)) return path.slice(1,-5);
  if (/^\/(knowledge|practice|graph|maps|exam-analysis|media\/(ph05-reader|u5-interactive-lab))\.html$/.test(path)) {
    return path.slice(1,-5);
  }
  return 'knowledge';
}

if (window === window.top && [studio, pages].includes(location.origin)) {
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.title = '匿名流量统计';
  frame.referrerPolicy = 'no-referrer';
  frame.src = studio + '/traffic.html';
  const send = () => frame.contentWindow.postMessage({page: pageName()}, studio);
  frame.addEventListener('load', () => {
    send();
    if (location.pathname === '/' || location.pathname === '/index.html') {
      window.addEventListener('hashchange', send);
    }
  }, {once: true});
  document.body.append(frame);
}
