import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/global.css';
import App from './App.jsx';
import { HAS_LANGUAGE_IN_PATH, IS_RTL, LANG, t } from './i18n.js';

// Every address carries its language: / and unknown paths become /en/.
if (!HAS_LANGUAGE_IN_PATH) {
  const { search, hash } = window.location;
  window.history.replaceState(null, '', `/${LANG}/${search}${hash}`);
}

document.documentElement.lang = LANG;
document.documentElement.dir = IS_RTL ? 'rtl' : 'ltr';
document.title = t('pageTitle');
document.querySelector('meta[name="description"]').content = t('pageDescription');

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
