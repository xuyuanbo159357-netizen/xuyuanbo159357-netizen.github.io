'use strict';

async function showDocument() {
  const parameters = new URLSearchParams(location.search);
  const session = parameters.get('session');
  const kind = parameters.get('document');
  const status = document.querySelector('#status');
  const response = await fetch('/media/ph05-documents.json?v=ph05-20261127');
  if (!response.ok) throw new Error('资料目录暂时无法加载。');
  const sessions = await response.json();
  const paper = Object.hasOwn(sessions, session) ? sessions[session] : undefined;
  const source = paper && Object.hasOwn(paper.documents, kind) ? paper.documents[kind] : undefined;
  if (!source) throw new Error('这个 PDF 链接没有对应的资料。');

  const heading = 'PH05 ' + paper.title + ' · ' + source.label;
  document.querySelector('#title').textContent = heading;
  document.title = heading + ' / OxfordAQA Physics';
  document.querySelector('#back').href = paper.url;
  document.querySelector('#back').textContent = '返回当前试卷';
  const original = document.querySelector('#original');
  original.href = source.url;
  original.hidden = false;

  const requested = Number(new URLSearchParams(location.hash.slice(1)).get('page'));
  const page = Number.isInteger(requested) && requested >= 1 && requested <= source.pages ? requested : 1;
  const pdf = await fetch(source.url);
  if (!pdf.ok) throw new Error('PDF 暂时无法预览。可使用上方的原件链接。');
  const bytes = await pdf.arrayBuffer();
  if (new TextDecoder().decode(new Uint8Array(bytes, 0, 5)) !== '%PDF-') {
    throw new Error('返回的文件不是 PDF。可使用上方的原件链接。');
  }
  const blobUrl = URL.createObjectURL(new Blob([bytes], {type:'application/pdf'}));
  const frame = document.querySelector('#document');
  frame.src = blobUrl + '#page=' + page;
  frame.hidden = false;
  status.textContent = '定位到 PDF 第 ' + page + ' 页，共 ' + source.pages + ' 页。';
  window.addEventListener('pagehide', event => {
    if (!event.persisted) URL.revokeObjectURL(blobUrl);
  });
}

showDocument().catch(error => {
  document.querySelector('#status').textContent = error.message;
});
