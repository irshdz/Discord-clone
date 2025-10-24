"use client";

export default function LineAnimation() {
  const items = ["TALK", "PLAY", "CHAT", "HANG OUT"];

  return (
    <div className="line-animation-wrapper">
      <div className="line-animation-track">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="line-animation-block">
            {items.map((word, j) => (
              <div key={j} className="line-animation-item">
                <img
                  src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/665786b8a93285bff36e194e_discord-mark-white%202.webp"
                  alt="discord-mark"
                />
                <span>{word}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}