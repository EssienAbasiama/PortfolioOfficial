import { useEffect, useRef, useState } from "react";

// A silent clip that stands in for a project's screenshot. It plays while it is
// on screen or under the pointer, and rests on the poster until then.
export const ProjectVideo = ({ src, poster, name }) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    // Visitors who ask for less motion still get it on hover.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const watcher = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.4 }
    );
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    // play() rejects when a quick pause interrupts it or the browser says no.
    if (inView || hovered) ref.current.play().catch(() => {});
    else ref.current.pause();
  }, [inView, hovered]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={`${name} demo`}
      muted
      loop
      playsInline
      preload='none'
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      className='w-full h-full object-cover rounded-2xl'
    />
  );
};

// The same clip, large enough to read and with its sound on. Opens over the page with controls.
export const VideoDialog = ({ src, poster, name, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={`${name} demo video`}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className='m-auto p-0 bg-transparent overflow-visible backdrop:bg-black/80'
      style={{ width: "min(94vw, 150vh)", maxWidth: "none" }}
    >
      <button
        type='button'
        onClick={onClose}
        aria-label='Close video'
        className='absolute -top-12 right-0 w-10 h-10 rounded-full black-gradient text-white text-2xl leading-none'
      >
        ×
      </button>
      <video
        src={src}
        poster={poster}
        autoPlay
        loop
        controls
        playsInline
        className='block w-full rounded-2xl'
      />
    </dialog>
  );
};
