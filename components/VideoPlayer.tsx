'use client';

import { useState } from 'react';
import type { Video } from '@/lib/curriculum';

export default function VideoPlayer({ videos }: { videos: Video[] }) {
  const [active, setActive] = useState(0);
  const v = videos[active];

  return (
    <div>
      <div className="player">
        <iframe
          key={v.id}
          src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0&modestbranding=1`}
          title={v.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <div className="between" style={{ marginTop: 10 }}>
        <span className="label">{v.creator}</span>
        <span className="label dim">{videos.length > 1 ? `Video ${active + 1} of ${videos.length}` : 'Video'}</span>
      </div>
      {videos.length > 1 && (
        <div className="vtabs">
          {videos.map((video, i) => (
            <button key={video.id} className={`vtab ${i === active ? 'on' : ''}`} onClick={() => setActive(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`} alt="" />
              <span style={{ display: 'grid', gap: 2 }}>
                <span className="t-sm">{video.title}</span>
                <span className="label dim">{video.creator}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
