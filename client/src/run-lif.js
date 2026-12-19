//process.env.API_URL='https://blockstream.info/api';
process.env.API_URL = location.origin+'/.lif.net/blockstream';
process.env.BASE_HREF = '/';
process.env.STATIC_ROOT = '/';
process.env.NATIVE_ASSET_LABEL = 'LIF';
process.browser = true;

import buffer from 'buffer';
import {load_progress} from 'lif-kernel/load_progress';
globalThis.Buffer = buffer.Buffer;
// init rxjs
import {createElement} from 'snabbdom-pragma';
function _createElement(tag, data, ...children){                                                                                                     
  // snabbdom needs empty elements filtered out
  let filtered = children.filter(c => c!=='');
  return createElement(tag, data, ...filtered);
}
globalThis.React = {
  createElement: _createElement,
  Fragment: 'fragment',
};

// "Loading… N" until the application is loaded: index.html is shown without
// the one of the loader
let l = load_progress();
try {
  await import('./run-browser.js');
} finally {
  l.remove();
}
