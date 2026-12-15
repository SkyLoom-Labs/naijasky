export default function Scene({ isDay }) {
  if (isDay) {
    return (
      <svg className="scene" viewBox="0 0 200 140" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
        <defs>
          <radialGradient id="sunglow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffd25e" stopOpacity=".6" />
            <stop offset="100%" stopColor="#ffd25e" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="140" cy="55" r="55" fill="url(#sunglow)" />
        <circle cx="140" cy="55" r="20" fill="#ffd25e" />
        <g fill="#ffffff" opacity=".85">
          <ellipse cx="92" cy="88" rx="26" ry="9" />
          <ellipse cx="110" cy="80" rx="16" ry="10" />
          <ellipse cx="172" cy="104" rx="22" ry="8" />
        </g>
      </svg>
    );
  }
  return (
    <svg className="scene" viewBox="0 0 200 140" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="moonglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#9db4ff" stopOpacity=".4" />
          <stop offset="100%" stopColor="#9db4ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="140" cy="56" r="52" fill="url(#moonglow)" />
      <path d="M146 38 A20 20 0 1 0 146 74 A24 24 0 0 1 146 38 Z" fill="#f3f6ff" />
      <g fill="#ffffff">
        <circle cx="80" cy="30" r="1.4" opacity=".8" />
        <circle cx="105" cy="18" r="1" opacity=".6" />
        <circle cx="178" cy="24" r="1.5" opacity=".8" />
        <circle cx="190" cy="70" r="1" opacity=".6" />
        <circle cx="96" cy="72" r="1.2" opacity=".7" />
        <circle cx="165" cy="96" r="1" opacity=".5" />
      </g>
    </svg>
  );
}
