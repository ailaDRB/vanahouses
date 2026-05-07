/**
 * VANA — Dark Forest Edition · index.js
 * 1. Preloader
 * 2. Custom cursor
 * 3. Navbar + full-screen menu
 * 4. Parallax (hero + immersion)
 * 5. Intro word reveal
 * 6. Immersion section reveal
 * 7. Generic scroll-reveal (.sr)
 * 8. CIRCULAR PROPERTY CAROUSEL — main feature
 * 9. Property filter (rebuilds carousel)
 * 10. Testimonial slider
 * 11. Location switcher
 * 12. Contact form
 * 13. Smooth anchor scroll
 */

/* ─────────────────────────────────────────────
   DATA — all 10 properties
───────────────────────────────────────────── */
const ALL_PROPS = [
    { id:'01', name:'Serenity Villa',        loc:'Phuket',     type:'villa',  badge:null,     img:'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&q=80&auto=format&fit=crop', stat:'60% energy savings',  price:'฿ 24.5M', desc:'Ocean-facing villa with infinity pool, solar systems and lush private gardens.' },
    { id:'02', name:'Cliffside Retreat',     loc:'Koh Samui',  type:'estate', badge:'Featured',img:'https://images.unsplash.com/photo-1615571022219-eb45cf7faa9d?w=600&q=80&auto=format&fit=crop', stat:'210% ROI increase',   price:'฿ 89M',   desc:'Dramatic cliffside estate with panoramic Gulf views and biophilic design.' },
    { id:'03', name:'Lagoon House',          loc:'Phuket',     type:'villa',  badge:null,     img:'https://images.unsplash.com/photo-1570737543098-0983d88f796d?w=600&q=80&auto=format&fit=crop', stat:'310% value growth',  price:'฿ 38.2M', desc:'Private lagoon-access villa with bamboo construction and a private jetty.' },
    { id:'04', name:'Zenith Residences',     loc:'Koh Samui',  type:'condo',  badge:null,     img:'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80&auto=format&fit=crop', stat:'510% rental yield',  price:'฿ 12.8M', desc:'Premium eco-condos with Japanese interiors and rooftop garden terraces.' },
    { id:'05', name:'Lotus Garden Villa',    loc:'Phuket',     type:'villa',  badge:'New',    img:'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80&auto=format&fit=crop', stat:'175% value growth',  price:'฿ 31.9M', desc:'Serene hillside retreat with lotus ponds and private spa courtyard.' },
    { id:'06', name:'Bamboo Bay Villa',      loc:'Koh Samui',  type:'villa',  badge:'New',    img:'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=600&q=80&auto=format&fit=crop', stat:'245% ROI boost',     price:'฿ 47.5M', desc:'Beachfront bamboo-frame villa with solar roof and zero-plastic interiors.' },
    { id:'07', name:'Siam Sky Condos',       loc:'Phuket',     type:'condo',  badge:'New',    img:'https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?w=600&q=80&auto=format&fit=crop', stat:'390% rental yield',  price:'฿ 9.2M',  desc:'Sky-high glass condos with bay views and vertical garden walls.' },
    { id:'08', name:'Green Pearl Residences',loc:'Koh Samui',  type:'condo',  badge:'New',    img:'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=600&q=80&auto=format&fit=crop', stat:'440% rental yield',  price:'฿ 15.6M', desc:'Boutique condos with rainforest terraces and natural mineral pool.' },
    { id:'09', name:'Royal Palms Estate',    loc:'Phuket',     type:'estate', badge:'New',    img:'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=600&q=80&auto=format&fit=crop', stat:'580% capital growth', price:'฿ 210M',  desc:'10-bedroom grand estate on 6 acres, with helipad and private marina.' },
    { id:'10', name:'Jade Mountain Estate',  loc:'Koh Samui',  type:'estate', badge:'New',    img:'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&q=80&auto=format&fit=crop', stat:'490% ROI increase',  price:'฿ 155M',  desc:'Mountaintop estate with 360° sea views and three infinity pools.' },
];

document.addEventListener('DOMContentLoaded', () => {

    /* ═══════════════════════════════════
       1. PRELOADER
    ═══════════════════════════════════ */
    const preloader = document.getElementById('preloader');
    const preCounter= document.getElementById('preCounter');
    document.body.style.overflow = 'hidden';

    let pct = 0;
    const pStart = performance.now();
    const pDur   = 2800;

    (function tickCounter(now) {
        pct = Math.min(Math.floor(((now - pStart) / pDur) * 100), 100);
        if (preCounter) preCounter.textContent = pct + '%';
        if (pct < 100) requestAnimationFrame(tickCounter);
    })(pStart);

    function showPlant() {
        const plant = document.querySelector('.plant-hero');
        if (plant) setTimeout(() => plant.classList.add('revealed'), 400);
    }

    function hideLoader() {
        if (!preloader) return;
        preloader.classList.add('done');
        document.body.style.overflow = '';
        showPlant();
    }

    const loaderTimer = setTimeout(hideLoader, 3600);
    window.addEventListener('load', () => { setTimeout(() => { clearTimeout(loaderTimer); hideLoader(); }, 3200); }, { once: true });


    /* ═══════════════════════════════════
       2. CUSTOM CURSOR
    ═══════════════════════════════════ */
    const curEl  = document.getElementById('cursor');
    const folEl  = document.getElementById('cursorFollower');
    const lblEl  = document.getElementById('cursorLabel');
    const hasHov = window.matchMedia('(hover:hover)').matches;

    if (!hasHov) {
        [curEl,folEl,lblEl].forEach(e => e && e.remove());
    } else {
        let mx=0,my=0,fx=0,fy=0;
        document.addEventListener('mousemove', e => {
            mx=e.clientX; my=e.clientY;
            if(curEl){ curEl.style.left=mx+'px'; curEl.style.top=my+'px'; }
        });
        (function lerpFol(){
            fx+=(mx-fx)*.1; fy+=(my-fy)*.1;
            if(folEl){ folEl.style.left=fx+'px'; folEl.style.top=fy+'px'; }
            if(lblEl){ lblEl.style.left=fx+'px'; lblEl.style.top=fy+'px'; }
            requestAnimationFrame(lerpFol);
        })();

        document.querySelectorAll('[data-cursor-text]').forEach(el => {
            el.addEventListener('mouseenter', () => {
                if(lblEl) lblEl.textContent = el.dataset.cursorText || 'VIEW';
                document.body.classList.add('cur-active');
            });
            el.addEventListener('mouseleave', () => document.body.classList.remove('cur-active'));
        });
    }


    /* ═══════════════════════════════════
       3. NAVBAR + MENU
    ═══════════════════════════════════ */
    const nav      = document.getElementById('nav');
    const menuBtn  = document.getElementById('menuBtn');
    const menuOvl  = document.getElementById('menuOverlay');
    let menuOpen   = false;

    window.addEventListener('scroll', () => {
        nav && nav.classList.toggle('scrolled', window.scrollY > 80);
    }, { passive:true });

    function toggleMenu(open) {
        menuOpen = open;
        menuBtn  && menuBtn.classList.toggle('open', open);
        menuBtn  && menuBtn.setAttribute('aria-expanded', open);
        menuOvl  && menuOvl.classList.toggle('open', open);
        menuOvl  && menuOvl.setAttribute('aria-hidden', !open);
        document.body.style.overflow = open ? 'hidden' : '';
    }

    menuBtn && menuBtn.addEventListener('click', () => toggleMenu(!menuOpen));
    document.querySelectorAll('.menu-link').forEach(l => l.addEventListener('click', () => toggleMenu(false)));
    document.addEventListener('keydown', e => { if(e.key==='Escape' && menuOpen) toggleMenu(false); });

    // Active nav
    const sections  = document.querySelectorAll('section[id]');
    const navItems  = document.querySelectorAll('.nav-item');
    window.addEventListener('scroll', () => {
        let cur='';
        sections.forEach(s => { if(s.getBoundingClientRect().top < window.innerHeight*.45) cur=s.id; });
        navItems.forEach(i => i.classList.toggle('active', i.getAttribute('href')?.replace('#','')===cur));
    }, { passive:true });


    /* ═══════════════════════════════════
       4. PARALLAX
    ═══════════════════════════════════ */
    const heroBgImg = document.querySelector('.hero-bg-img');
    const immWrap   = document.querySelector('.immersion-img-wrap');
    const immEl     = document.querySelector('.immersion');

    window.addEventListener('scroll', () => {
        const sy = window.scrollY;
        if(heroBgImg) heroBgImg.style.transform = `translateY(${sy*.22}px)`;
        if(immWrap && immEl){
            const r = immEl.getBoundingClientRect();
            immWrap.style.transform = `translateY(${(window.innerHeight/2-(r.top+r.height/2))*.15}px)`;
        }
    }, { passive:true });


    /* ═══════════════════════════════════
       5. INTRO WORD REVEAL
    ═══════════════════════════════════ */
    const words = document.querySelectorAll('.intro-word');
    if(words.length && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
            if(entries[0].isIntersecting){
                words.forEach((w,i) => setTimeout(() => w.classList.add('lit'), i*65));
                io.disconnect();
            }
        }, { threshold:.3 });
        const introEl = document.querySelector('.intro');
        if(introEl) io.observe(introEl);
    }


    /* ═══════════════════════════════════
       6. IMMERSION REVEAL
    ═══════════════════════════════════ */
    if(immEl && 'IntersectionObserver' in window){
        const io = new IntersectionObserver(entries => {
            if(entries[0].isIntersecting){ immEl.classList.add('in-view'); io.disconnect(); }
        }, { threshold:.2 });
        io.observe(immEl);
    }


    /* ═══════════════════════════════════
       7. GENERIC SCROLL-REVEAL
    ═══════════════════════════════════ */
    const srTargets = [
        ...document.querySelectorAll('.intro-columns p'),
        ...document.querySelectorAll('.loc-tab'),
        document.querySelector('.loc-map-wrap'),
        document.querySelector('.testi-controls'),
        document.querySelector('.contact-left'),
        document.querySelector('.contact-form-wrap'),
        ...document.querySelectorAll('.footer-col'),
    ];
    srTargets.forEach((el,i) => {
        if(!el) return;
        el.classList.add('sr');
        el.style.transitionDelay = Math.min(i,4)*.08 + 's';
    });
    if('IntersectionObserver' in window){
        const io = new IntersectionObserver((es,obs) => {
            es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); } });
        }, { threshold:.1 });
        document.querySelectorAll('.sr').forEach(el => io.observe(el));
    } else {
        document.querySelectorAll('.sr').forEach(el => el.classList.add('visible'));
    }


    /* ═══════════════════════════════════
       8. PROPERTIES HORIZONTAL SLIDER
    ═══════════════════════════════════ */
    const propsTrack  = document.getElementById('propsTrack');
    const propsOuter  = document.getElementById('propsOuter');
    const propsPrevBtn= document.getElementById('propsPrev');
    const propsNextBtn= document.getElementById('propsNext');
    const propsProg   = document.getElementById('propsProgressFill');
    const propsCount  = document.getElementById('propsCount');

    let activeProps   = [...ALL_PROPS];
    let propsIdx      = 0;
    const CARD_W      = 340;
    const CARD_GAP    = 24;
    const CARD_STEP   = CARD_W + CARD_GAP;

    function buildProps(props) {
        if (!propsTrack) return;
        propsTrack.innerHTML = '';

        props.forEach((p, i) => {
            const card = document.createElement('article');
            card.className = 'prop-card';
            card.dataset.type = p.type;
            card.setAttribute('data-cursor-text', 'VIEW');

            card.innerHTML = `
                <div class="pc-img"><img src="${p.img}" alt="${p.name}" loading="${i < 3 ? 'eager' : 'lazy'}" /></div>
                ${p.badge ? `<div class="pc-badge">${p.badge}</div>` : ''}
                <div class="pc-tag">${p.type.charAt(0).toUpperCase()+p.type.slice(1)}</div>
                <div class="pc-base">
                    <div class="pc-num">${p.id}</div>
                    <div class="pc-name">${p.name}</div>
                    <div class="pc-loc">${p.loc}</div>
                </div>
                <div class="pc-hover">
                    <div class="pc-hover-top">
                        <span class="pc-price">${p.price}</span>
                        <span class="pc-stat">${p.stat}</span>
                    </div>
                    <p class="pc-desc">${p.desc}</p>
                    <div class="pc-cta">View Property <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg></div>
                </div>`;

            propsTrack.appendChild(card);
        });

        /* Cursor listeners on new cards */
        propsTrack.querySelectorAll('[data-cursor-text]').forEach(el => {
            el.addEventListener('mouseenter', () => {
                if(lblEl) lblEl.textContent = 'VIEW';
                document.body.classList.add('cur-card');
            });
            el.addEventListener('mouseleave', () => document.body.classList.remove('cur-card'));
        });
    }

    function updatePropsUI() {
        if (!propsTrack) return;
        propsTrack.style.transform = `translateX(-${propsIdx * CARD_STEP}px)`;
        const total = activeProps.length;
        if (propsCount) propsCount.textContent = `${String(propsIdx+1).padStart(2,'0')} / ${String(total).padStart(2,'0')}`;
        if (propsProg)  propsProg.style.width  = `${((propsIdx+1)/total)*100}%`;
        if (propsPrevBtn) propsPrevBtn.style.opacity = propsIdx === 0 ? '.32' : '1';
        if (propsNextBtn) propsNextBtn.style.opacity = propsIdx >= total-1 ? '.32' : '1';
    }

    function goProps(dir) {
        const max = activeProps.length - 1;
        propsIdx = Math.max(0, Math.min(propsIdx + dir, max));
        updatePropsUI();
    }

    propsPrevBtn && propsPrevBtn.addEventListener('click', () => goProps(-1));
    propsNextBtn && propsNextBtn.addEventListener('click', () => goProps(1));

    /* Keyboard arrows */
    document.addEventListener('keydown', e => {
        if(e.key === 'ArrowLeft')  goProps(-1);
        if(e.key === 'ArrowRight') goProps(1);
    });

    /* Drag / swipe */
    let dragStartX = 0, dragging = false;
    propsOuter && propsOuter.addEventListener('mousedown', e => { dragging = true; dragStartX = e.clientX; });
    window.addEventListener('mousemove', e => {
        if (!dragging) return;
        if (Math.abs(e.clientX - dragStartX) > 44) {
            dragging = false;
            goProps(e.clientX < dragStartX ? 1 : -1);
        }
    });
    window.addEventListener('mouseup', () => { dragging = false; });

    let touchStartX = 0;
    propsOuter && propsOuter.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive:true });
    propsOuter && propsOuter.addEventListener('touchend', e => {
        const dx = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 40) goProps(dx > 0 ? 1 : -1);
    }, { passive:true });

    /* Init */
    buildProps(activeProps);
    updatePropsUI();


    /* ═══════════════════════════════════
       9. PROPERTY FILTER
    ═══════════════════════════════════ */
    document.querySelectorAll('.filter-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            const filter = pill.dataset.filter;

            document.querySelectorAll('.filter-pill').forEach(p => {
                p.classList.remove('active'); p.setAttribute('aria-selected','false');
            });
            pill.classList.add('active'); pill.setAttribute('aria-selected','true');

            activeProps = filter === 'all' ? [...ALL_PROPS] : ALL_PROPS.filter(p => p.type === filter);
            propsIdx    = 0;

            if (propsTrack) {
                propsTrack.style.transition = 'none';
                propsTrack.style.opacity    = '0';
                setTimeout(() => {
                    buildProps(activeProps);
                    propsTrack.style.transition = '';
                    propsTrack.style.opacity    = '1';
                    updatePropsUI();
                }, 220);
            }
        });
    });


    /* ═══════════════════════════════════
       10. TESTIMONIAL SLIDER
    ═══════════════════════════════════ */
    const slides      = document.querySelectorAll('.testi-slide');
    const testiPrev   = document.getElementById('testiPrev');
    const testiNext   = document.getElementById('testiNext');
    const testiProg   = document.getElementById('testiProgressFill');
    const testiCount  = document.getElementById('testiCount');
    const nSlides     = slides.length;
    let   tCur        = 0;

    function showSlide(idx) {
        slides.forEach((s,i) => {
            s.style.display   = i===idx ? '' : 'none';
            s.setAttribute('aria-hidden', i!==idx);
            if(i===idx){
                s.style.opacity='0'; s.style.transform='translateY(8px)';
                requestAnimationFrame(()=>{
                    s.style.transition='opacity .5s ease,transform .5s ease';
                    s.style.opacity='1'; s.style.transform='none';
                });
            }
        });
        if(testiProg)  testiProg.style.width  = `${((idx+1)/nSlides)*100}%`;
        if(testiCount) testiCount.textContent = `${String(idx+1).padStart(2,'0')} / ${String(nSlides).padStart(2,'0')}`;
    }

    slides.forEach((s,i) => { s.style.display = i===0?'':'none'; if(i!==0) s.setAttribute('aria-hidden','true'); });
    showSlide(0);

    testiPrev && testiPrev.addEventListener('click', () => { tCur=(tCur-1+nSlides)%nSlides; showSlide(tCur); resetTA(); });
    testiNext && testiNext.addEventListener('click', () => { tCur=(tCur+1)%nSlides; showSlide(tCur); resetTA(); });

    let taTimer = setInterval(() => { tCur=(tCur+1)%nSlides; showSlide(tCur); }, 7000);
    function resetTA(){ clearInterval(taTimer); taTimer=setInterval(()=>{ tCur=(tCur+1)%nSlides; showSlide(tCur); },9000); }

    /* Touch swipe on testimonials */
    let tSwX=0;
    const tTrack = document.getElementById('testiTrack');
    tTrack && tTrack.addEventListener('touchstart', e=>{ tSwX=e.touches[0].clientX; }, { passive:true });
    tTrack && tTrack.addEventListener('touchend',   e=>{ const d=tSwX-e.changedTouches[0].clientX; if(Math.abs(d)>40){ tCur=(tCur+(d>0?1:-1)+nSlides)%nSlides; showSlide(tCur); resetTA(); } }, { passive:true });


    /* ═══════════════════════════════════
       11. LOCATION SWITCHER
    ═══════════════════════════════════ */
    const locTabs   = document.querySelectorAll('.loc-tab');
    const locBlocks = document.querySelectorAll('.loc-info-block');
    const pinPhuket = document.getElementById('pinPhuket');
    const pinSamui  = document.getElementById('pinSamui');

    locTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const loc = tab.dataset.loc;
            locTabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-pressed','false'); });
            tab.classList.add('active'); tab.setAttribute('aria-pressed','true');
            locBlocks.forEach(b => {
                if(b.dataset.loc===loc){
                    b.classList.remove('hidden'); b.style.opacity='0';
                    requestAnimationFrame(()=>{ b.style.transition='opacity .4s'; b.style.opacity='1'; });
                } else {
                    b.style.opacity='0'; setTimeout(()=>b.classList.add('hidden'),320);
                }
            });
            if(pinPhuket) pinPhuket.style.opacity = loc==='phuket'   ? '1' : '.35';
            if(pinSamui)  pinSamui.style.opacity  = loc==='kohsamui' ? '1' : '.35';
        });
    });

    if(pinPhuket) pinPhuket.style.opacity='1';
    if(pinSamui)  pinSamui.style.opacity='.35';


    /* ═══════════════════════════════════
       12. CONTACT FORM
    ═══════════════════════════════════ */
    const form     = document.getElementById('contactForm');
    const sbtn     = document.getElementById('submitBtn');
    const fb       = document.getElementById('formFeedback');

    const setE =(id,eid,m)=>{ const i=document.getElementById(id); if(i)i.classList.add('invalid'); const e=document.getElementById(eid); if(e)e.textContent=m; };
    const clrE =(id,eid)  =>{ const i=document.getElementById(id); if(i)i.classList.remove('invalid'); const e=document.getElementById(eid); if(e)e.textContent=''; };

    ['firstName','lastName','email','budget'].forEach(id=>{
        const el=document.getElementById(id); if(!el) return;
        el.addEventListener('input',  ()=>clrE(id,id+'Err'));
        el.addEventListener('change', ()=>clrE(id,id+'Err'));
    });

    function validate(){
        let ok=true;
        const fn=document.getElementById('firstName');
        const ln=document.getElementById('lastName');
        const em=document.getElementById('email');
        const bd=document.getElementById('budget');
        if(!fn?.value.trim()){ setE('firstName','firstNameErr','Required.'); ok=false; } else clrE('firstName','firstNameErr');
        if(!ln?.value.trim()){ setE('lastName','lastNameErr','Required.');  ok=false; } else clrE('lastName','lastNameErr');
        if(!em?.value.trim()){ setE('email','emailErr','Required.');        ok=false; }
        else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())){ setE('email','emailErr','Invalid email.'); ok=false; }
        else clrE('email','emailErr');
        if(!bd?.value){ setE('budget','budgetErr','Required.'); ok=false; } else clrE('budget','budgetErr');
        return ok;
    }

    form && form.addEventListener('submit', async e=>{
        e.preventDefault();
        if(fb){ fb.className='form-feedback'; fb.textContent=''; }
        if(!validate()) return;
        if(sbtn){ sbtn.classList.add('loading'); sbtn.disabled=true; }
        try {
            await new Promise(r=>setTimeout(r,1800));
            if(fb){ fb.textContent='Your enquiry has been received. We will be in touch within 24 hours.'; fb.classList.add('success'); }
            form.reset();
        } catch {
            if(fb){ fb.textContent='Something went wrong. Please email us directly.'; fb.classList.add('error'); }
        } finally {
            if(sbtn){ sbtn.classList.remove('loading'); sbtn.disabled=false; }
            fb && fb.scrollIntoView({ behavior:'smooth', block:'nearest' });
        }
    });


    /* ═══════════════════════════════════
       13. SMOOTH ANCHOR SCROLL
    ═══════════════════════════════════ */
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
        a.addEventListener('click', e=>{
            const t = document.querySelector(a.getAttribute('href'));
            if(!t) return;
            e.preventDefault();
            const top = t.getBoundingClientRect().top + window.scrollY - (nav?.offsetHeight||70);
            window.scrollTo({ top, behavior:'smooth' });
        });
    });

}); // end DOMContentLoaded