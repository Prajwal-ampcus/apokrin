import { useEffect, useRef, useState } from 'react';
import { BarChart3, Cookie, Megaphone, ShieldCheck, X } from 'lucide-react';
import './PrivacyControls.css';

const STORAGE_KEY = 'apokrin-cookie-consent-v1';
type Consent = { necessary: true; analytics: boolean; marketing: boolean };
const defaults: Consent = { necessary: true, analytics: false, marketing: false };
function readConsent(): Consent | null {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return value?.necessary === true && typeof value.analytics === 'boolean' && typeof value.marketing === 'boolean' ? value : null;
  } catch { return null; }
}

export default function PrivacyControls() {
  const [consent, setConsent] = useState<Consent>(() => readConsent() || defaults);
  const [panel, setPanel] = useState<'cookies' | null>(null);
  const [notice, setNotice] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!panel) return;
    const previous = document.activeElement as HTMLElement | null;
    const modal = dialog.current;
    const overflow = document.body.style.overflow;
    modal?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      modal?.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [panel]);

  function save(next: Consent) {
    setConsent(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setNotice('Cookie preferences saved.');
    } catch { setNotice('Preferences applied for this visit. Your browser could not save them.'); }
    window.dispatchEvent(new CustomEvent('apokrin:cookie-consent', { detail: next }));
    setPanel(null);
  }

  return <>
    <button className="privacy-cookie-launcher" aria-label="Open cookie preferences" onClick={() => { setNotice(''); setPanel('cookies'); }}><Cookie size={23} /></button>
    <span className="privacy-status" role="status">{notice}</span>
    {panel && <dialog ref={dialog} className={`privacy-dialog privacy-${panel}`} aria-labelledby="privacy-title" onCancel={() => setPanel(null)} onClick={event => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) setPanel(null); } }}>
      <header className="privacy-header">
        <div><h2 id="privacy-title">Cookie Preferences</h2><p>Customize your consent settings</p></div>
        <button className="privacy-close" aria-label="Close dialog" onClick={() => setPanel(null)}><X size={20} /></button>
      </header>
      <>
        <div className="privacy-body">
          <p className="privacy-intro">Manage optional cookies. Essential cookies stay enabled.</p>
          <section className="privacy-category"><div className="privacy-category-heading"><ShieldCheck size={18} /><h3>Strictly Necessary</h3><span className="privacy-required">Required</span></div><p>Required for security and core site features.</p></section>
          {([{ key: 'analytics', title: 'Analytics Cookies', Icon: BarChart3, description: 'Help us measure usage and improve performance.' }, { key: 'marketing', title: 'Marketing Cookies', Icon: Megaphone, description: 'Support relevant ads and measure campaigns.' }] as const).map(({ key, title, Icon, description }) => <section className="privacy-category" key={key}>
            <div className="privacy-category-heading"><Icon size={18} /><h3>{title}</h3><input className="privacy-consent-toggle" type="checkbox" role="switch" aria-label={`Allow ${title}`} checked={consent[key]} onChange={event => setConsent(current => ({ ...current, [key]: event.target.checked }))} /></div><p>{description}</p>
          </section>)}
        </div>
        <footer className="privacy-actions"><button className="privacy-primary" onClick={() => save(consent)}>Save Preferences</button><button className="privacy-secondary" onClick={() => save({ necessary: true, analytics: true, marketing: true })}>Accept All</button></footer>
      </>
    </dialog>}
  </>;
}
