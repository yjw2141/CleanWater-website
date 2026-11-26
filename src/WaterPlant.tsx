export default function WaterPlant({ small = false }: { small?: boolean }) {
  return (
    <svg
      className={`water-plant ${small ? "small" : ""}`}
      viewBox="0 0 680 510"
      fill="none"
      role="img"
      aria-label="순수·초순수 제조 설비를 표현한 예시 도해"
    >
      <defs>
        <linearGradient id="tank" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#497a89" />
          <stop offset=".25" stopColor="#d4e8e8" />
          <stop offset=".52" stopColor="#8cafb7" />
          <stop offset=".75" stopColor="#e3eeee" />
          <stop offset="1" stopColor="#577c8d" />
        </linearGradient>
        <linearGradient id="glass" x2="1" y2="1">
          <stop stopColor="#38d6de" stopOpacity=".25" />
          <stop offset="1" stopColor="#136680" stopOpacity=".05" />
        </linearGradient>
        <linearGradient id="floor">
          <stop stopColor="#65b9c5" stopOpacity=".05" />
          <stop offset="1" stopColor="#70b5c8" stopOpacity=".2" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>
      <ellipse
        cx="370"
        cy="330"
        rx="190"
        ry="130"
        fill="#1cb4c4"
        opacity=".15"
        filter="url(#glow)"
      />
      <g stroke="#4e95aa" strokeOpacity=".14">
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${60 + i * 50} 75v355M60 ${80 + i * 32}h550`} />
        ))}
      </g>
      <path
        d="m69 397 315-100 259 107-316 100Z"
        fill="url(#floor)"
        stroke="#5a93a6"
        strokeOpacity=".35"
      />
      <g stroke="#94b8c3" strokeWidth="5">
        <path d="M166 393V245h272v158M179 423V302h348v122M179 302l-13-57M527 302l-89-57M179 423l-13-30" />
        <path d="M185 408h333M172 385h270" />
      </g>
      <g>
        {[224, 280, 336].map((x, i) => (
          <g key={x}>
            <path
              d={`M${x - 20} ${164 + i * 8}q20-13 40 0v193q-20 16-40 0Z`}
              fill="url(#tank)"
            />
            <ellipse cx={x} cy={164 + i * 8} rx="20" ry="8" fill="#c8e0e2" />
            <path
              d={`M${x - 20} 216h40M${x - 20} 320h40`}
              stroke="#2f5e71"
              strokeWidth="4"
            />
            <path
              d={`M${x} ${157 + i * 8}v-20h56v29`}
              stroke="#b1ced3"
              strokeWidth="5"
            />
            <path d={`M${x} 365v18h52`} stroke="#aecbd3" strokeWidth="5" />
          </g>
        ))}
      </g>
      <g transform="translate(380 210)">
        <path d="m0 12 90-14 32 15v150l-90 17L0 164Z" fill="#7b9eab" />
        <path d="m0 12 90-14v153L0 164Z" fill="#c5d9de" />
        <path d="m11 29 65-10v69l-65 10Z" fill="#103d51" />
        <path d="m20 38 47-7v31l-47 7Z" fill="#176e80" />
        <path d="m26 46 10-2m-10 9 25-4" stroke="#69dbe0" strokeWidth="2" />
        <circle cx="23" cy="85" r="3" fill="#34cabc" />
        <circle cx="38" cy="82" r="3" fill="#e2bf77" />
        <path
          d="m15 117 52-8m-52 16 52-8m-52 16 52-8"
          stroke="#7b9da8"
          strokeWidth="3"
        />
      </g>
      <g stroke="#acd9dc" strokeWidth="7">
        <path d="M130 375v-90h71M350 376h208v-98h-54" />
        <path d="M126 283h25" stroke="#43cfce" />
        <path d="M545 280h26" stroke="#43cfce" />
      </g>
      <g
        fill="#9edbe1"
        fontFamily="Arial, sans-serif"
        fontSize="10"
        letterSpacing="2"
      >
        <text x="98" y="126">
          ENGINEERED FOR PURITY
        </text>
      </g>
      <g stroke="#4acbd3" strokeWidth="1" opacity=".7">
        <path d="M139 137h90l22 26M480 188h65v51M115 431h65" />
        <circle cx="251" cy="163" r="3" />
        <circle cx="545" cy="241" r="3" />
      </g>
    </svg>
  );
}
