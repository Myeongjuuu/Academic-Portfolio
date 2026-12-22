import { useEffect, useRef, useState } from 'react';
import { navSections, sectionDomId } from '../config/site';
import { ui } from '../config/ui';
import { t } from '../i18n';

const TOC_ITEMS = navSections('inFloatingNav').map(([id, label]) => ({
  id: sectionDomId[id],
  label,
}));

/** DOM ids that bound the floating navigation's visible range. */
const FIRST_ID = TOC_ITEMS[0]?.id ?? '';
const LAST_ID = TOC_ITEMS[TOC_ITEMS.length - 1]?.id ?? '';

export function FloatingTOC() {
  const [active, setActive] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [inAbout, setInAbout] = useState(false);
  const [flashingId, setFlashingId] = useState<string | null>(null);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevActiveRef = useRef<string>('');

  useEffect(() => {
    let frame=0;
    const update=()=>{
      frame=0;
      const nav=document.querySelector('.site-nav');
      const offset=(nav?.getBoundingClientRect().height??72)+20;
      const readingLine=offset+Math.min(120,window.innerHeight*.18);
      let current=FIRST_ID;
      for(const {id} of TOC_ITEMS){
        const el=document.getElementById(id);
        if(el&&el.getBoundingClientRect().top<=readingLine)current=id;
      }
      setActive(current);
      setScrolled(window.scrollY>80);
      const first = document.getElementById(FIRST_ID);
      const last = document.getElementById(LAST_ID);
      setInAbout(Boolean(first && last &&
        first.getBoundingClientRect().top <= offset + 2 &&
        last.getBoundingClientRect().bottom > offset));
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    const observer=new ResizeObserver(schedule);
    const area=document.querySelector('.about-area');
    if(area)observer.observe(area);
    update();
    return()=>{
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
    };
  }, []);

  // Flash the active section label for 5 s whenever the active section changes
  useEffect(() => {
    if (!active || prevActiveRef.current === active) return;
    prevActiveRef.current = active;
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    setFlashingId(active);
    flashTimerRef.current = setTimeout(() => setFlashingId(null), 5000);
    return () => { if (flashTimerRef.current) clearTimeout(flashTimerRef.current); };
  }, [active]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (TOC_ITEMS.length === 0) return null;

  return (
    <nav className={`floating-toc${inAbout ? ' floating-toc--visible' : ''}${scrolled ? ' floating-toc--scrolled' : ''}`} aria-label={t(ui.pageSections)}>
      <ul>
        {TOC_ITEMS.map(({ id, label }) => (
          <li key={id}>
            <button
              className={`ftoc-item${active === id ? ' ftoc-item--active' : ''}${flashingId === id ? ' ftoc-item--flash' : ''}`}
              onClick={() => scrollTo(id)}
              title={t(label)}
              aria-label={t(label)}
              aria-current={active===id?'location':undefined}
            >
              <span className="ftoc-label">{t(label)}</span>
              <span className="ftoc-dot" />
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
