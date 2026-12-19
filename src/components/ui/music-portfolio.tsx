import React, { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { cn } from '../../lib/utils';

gsap.registerPlugin(ScrambleTextPlugin);

const TimeDisplay = ({ CONFIG = {} }: { CONFIG?: any }) => {
  const [time, setTime] = useState({ hours: '', minutes: '', dayPeriod: '' });

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: any = {
        timeZone: CONFIG.timeZone || 'Europe/Bratislava',
        hour12: true,
        hour: "numeric",
        minute: "numeric",
      };
      const formatter = new Intl.DateTimeFormat("en-US", options);
      const parts = formatter.formatToParts(now);
      setTime({
        hours: parts.find((part: any) => part.type === "hour")?.value || '',
        minutes: parts.find((part: any) => part.type === "minute")?.value || '',
        dayPeriod: parts.find((part: any) => part.type === "dayPeriod")?.value || ''
      });
    };
    updateTime();
    const interval = setInterval(updateTime, CONFIG.timeUpdateInterval || 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <time className="corner-item bottom-right" id="current-time">
      {time.hours}<span className="time-blink">:</span>{time.minutes} {time.dayPeriod}
    </time>
  );
};

const ProjectItem = ({ project, index, onMouseEnter, onMouseLeave, isActive, isIdle, itemRef }: any) => {
  const textRefs: any = {
    artist: useRef(null),
    album: useRef(null),
    category: useRef(null),
    label: useRef(null),
    year: useRef(null),
  };

  useEffect(() => {
    if (isActive) {
      Object.entries(textRefs).forEach(([key, ref]: [string, any]) => {
        if (ref.current) {
          gsap.killTweensOf(ref.current);
          gsap.to(ref.current, {
            duration: 0.8,
            scrambleText: {
              text: project[key],
              chars: "qwerty1337h@ck3r",
              revealDelay: 0.3,
              speed: 0.4
            }
          });
        }
      });
    } else {
      Object.entries(textRefs).forEach(([key, ref]: [string, any]) => {
        if (ref.current) {
          gsap.killTweensOf(ref.current);
          ref.current.textContent = project[key];
        }
      });
    }
  }, [isActive, project]);

  return (
    <li
      ref={itemRef}
      className={`project-item ${isActive ? 'active' : ''} ${isIdle ? 'idle' : ''}`}
      onMouseEnter={() => onMouseEnter(index, project.image)}
      onMouseLeave={onMouseLeave}
      data-image={project.image}
    >
      <span ref={textRefs.artist} className="project-data artist hover-text">
        {project.artist}
      </span>
      <span ref={textRefs.album} className="project-data album hover-text">
        {project.album}
      </span>
      <span ref={textRefs.category} className="project-data category hover-text">
        {project.category}
      </span>
      <span ref={textRefs.label} className="project-data label hover-text">
        {project.label}
      </span>
      <span ref={textRefs.year} className="project-data year hover-text">
        {project.year}
      </span>
    </li>
  );
};

const MusicPortfolio = ({ PROJECTS_DATA = [], LOCATION = {}, CALLBACKS = {}, CONFIG = {}, SOCIAL_LINKS = {} }: any) => {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isIdle, setIsIdle] = useState(true);

  const backgroundRef = useRef(null);
  const containerRef = useRef(null);
  const idleTimerRef = useRef(null);
  const idleAnimationRef = useRef(null);
  const debounceRef = useRef(null);
  const projectItemsRef = useRef([]);

  useEffect(() => {
    PROJECTS_DATA.forEach((project: any) => {
      if (project.image) {
        const img = new Image();
        img.src = project.image;
      }
    });
  }, []);

  const startIdleAnimation = useCallback(() => {
    if (idleAnimationRef.current) return;
    const timeline = gsap.timeline({ repeat: -1, repeatDelay: 2 });
    projectItemsRef.current.forEach((item: any, index: number) => {
      if (!item) return;
      const hideTime = 0 + index * 0.05;
      const showTime = 0 + (PROJECTS_DATA.length * 0.05 * 0.5) + index * 0.05;
      timeline.to(item, { opacity: 0.05, duration: 0.1, ease: "power2.inOut" }, hideTime);
      timeline.to(item, { opacity: 1, duration: 0.1, ease: "power2.inOut" }, showTime);
    });
    idleAnimationRef.current = timeline;
  }, []);

  const stopIdleAnimation = useCallback(() => {
    if (idleAnimationRef.current) {
      idleAnimationRef.current.kill();
      idleAnimationRef.current = null;
      projectItemsRef.current.forEach((item: any) => {
        if (item) gsap.set(item, { opacity: 1 });
      });
    }
  }, []);

  const startIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      if (activeIndex === -1) {
        setIsIdle(true);
        startIdleAnimation();
      }
    }, CONFIG.idleDelay || 4000);
  }, [activeIndex, startIdleAnimation]);

  const stopIdleTimer = useCallback(() => {
    if (idleTimerRef.current) {
      clearTimeout(idleTimerRef.current);
      idleTimerRef.current = null;
    }
  }, []);

  const handleProjectMouseEnter = useCallback((index: number, imageUrl: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    stopIdleAnimation();
    stopIdleTimer();
    setIsIdle(false);
    if (activeIndex === index) return;
    setActiveIndex(index);
    if (imageUrl && backgroundRef.current) {
      const bg = backgroundRef.current as any;
      bg.style.transition = "none";
      bg.style.transform = "translate(-50%, -50%) scale(1.2)";
      bg.style.backgroundImage = `url(${imageUrl})`;
      bg.style.opacity = "1";
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          bg.style.transition = "opacity 0.6s ease, transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
          bg.style.transform = "translate(-50%, -50%) scale(1.0)";
        });
      });
    }
  }, [activeIndex, stopIdleAnimation, stopIdleTimer]);

  const handleProjectMouseLeave = useCallback(() => {
    debounceRef.current = setTimeout(() => {}, 50);
  }, []);

  const handleContainerMouseLeave = useCallback(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setActiveIndex(-1);
    if (backgroundRef.current) (backgroundRef.current as any).style.opacity = "0";
    startIdleTimer();
  }, [startIdleTimer]);

  useEffect(() => {
    startIdleTimer();
    return () => {
      stopIdleTimer();
      stopIdleAnimation();
    };
  }, [startIdleTimer, stopIdleTimer, stopIdleAnimation]);

  return (
    <>
      <div className="container">
        <main
          ref={containerRef}
          className={`portfolio-container ${activeIndex !== -1 ? 'has-active' : ''}`}
          onMouseLeave={handleContainerMouseLeave}
        >
          <h1 className="sr-only">Music Portfolio</h1>
          <ul className="project-list" role="list">
            {PROJECTS_DATA.map((project: any, index: number) => (
              <ProjectItem
                key={project.id}
                project={project}
                index={index}
                onMouseEnter={handleProjectMouseEnter}
                onMouseLeave={handleProjectMouseLeave}
                isActive={activeIndex === index}
                isIdle={isIdle}
                itemRef={(el: any) => projectItemsRef.current[index] = el}
              />
            ))}
          </ul>
        </main>
        <div
          ref={backgroundRef}
          className="background-image"
          id="backgroundImage"
          role="img"
          aria-hidden="true"
        />
        <aside className="corner-elements">
          <div className="corner-item top-left">
            <div className="corner-square" aria-hidden="true"></div>
          </div>
          <nav className="corner-item top-right">
            <a href="#about">O nás</a> | <a href="#work">Projekty</a> | <a href="#contact">Kontakt</a>
          </nav>
          <div className="corner-item bottom-left">48.1486° N, 17.1077° E</div>
          <TimeDisplay CONFIG={CONFIG} />
        </aside>
      </div>
    </>
  );
};

export default MusicPortfolio;
