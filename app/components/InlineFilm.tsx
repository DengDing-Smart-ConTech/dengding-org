"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type Props = {
  src: string;
  poster: string;
  label: string;
  duration: string;
};

export default function InlineFilm({ src, poster, label, duration }: Props) {
  const [video, setVideo] = useState<HTMLVideoElement | null>(null);
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState(false);
  const showCover = video !== null && !active && !failed;

  function restoreFocus(control: HTMLElement | null) {
    if (control && document.activeElement === video) {
      control.focus({ preventScroll: true });
    }
  }

  function start() {
    if (!video) return;
    setActive(true);
    video.focus({ preventScroll: true });
    // A browser can deny scripted playback. Keep its own play control available.
    video.play().catch(() => {
      if (video.error) setFailed(true);
    });
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl border border-[#fbec96]/30 bg-black shadow-2xl">
      <video
        ref={setVideo}
        className="block h-full w-full object-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#fbec96]"
        width={1920}
        height={1080}
        controls={!showCover && !failed}
        playsInline
        preload="none"
        tabIndex={showCover || failed ? -1 : 0}
        poster={poster}
        aria-label={label}
        onPlay={() => setActive(true)}
        onError={() => setFailed(true)}
        onEnded={(event) => {
          event.currentTarget.load();
          setActive(false);
        }}
      >
        <source src={src} type="video/mp4" onError={() => setFailed(true)} />
        <a href={src}>{label}</a>
      </video>
      {showCover && (
        <button
          type="button"
          ref={restoreFocus}
          className="group absolute inset-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#fbec96]"
          onClick={start}
        >
          <span className="absolute bottom-[7%] left-[5%] flex min-h-11 items-center gap-2.5 rounded-full border border-[#efd28b]/60 bg-[#08181c]/95 px-4 py-2 text-sm font-semibold text-white transition-colors group-hover:bg-[#193333] lg:text-base">
            <Play aria-hidden="true" size={16} className="fill-current text-[#fbec96]" />
            {label}
            <span className="text-xs tabular-nums text-[#efd28b]">{duration}</span>
          </span>
        </button>
      )}
      {failed && (
        <div role="status" className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-sm text-white">
          <p>影片載入失敗，請確認網路連線。</p>
          <a ref={restoreFocus} href={src} className="p-3 underline underline-offset-4">直接開啟影片 ↗</a>
        </div>
      )}
    </div>
  );
}
