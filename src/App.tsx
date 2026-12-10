import { useState } from "react";

type Entry = {
  heading: string;
  category?: string;
  filterGroup?: string;
  visual?: "atom-emblem" | "hierarchy-tree";
  body: string;
  points?: string[];
};

type Section = {
  label: string;
  index: string;
  title: string;
  intro: string;
  layout?: "grid" | "specs";
  filters?: string[];
  entries: Entry[];
  command: string;
};

function TeleportHudGraphic({
  variant,
  orderStyle,
}: {
  variant: "station" | "architecture";
  orderStyle?: React.CSSProperties;
}) {
  return (
    <div
      className="reveal"
      style={{
        ...orderStyle,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "14px",
        marginBottom: "14px",
        border: "1px solid rgba(158, 240, 168, 0.2)",
        backgroundColor: "rgba(9, 22, 13, 0.65)",
      }}
    >
      <div className="symbol-glitch atom-visual-glitch hud-svg-wrap" style={orderStyle}>
        {variant === "station" ? (
          <svg
            width="360"
            height="175"
            viewBox="0 0 360 175"
            fill="none"
            style={{ filter: "drop-shadow(0 0 6px rgba(158, 240, 168, 0.2))", display: "block" }}
          >
            <defs>
              <linearGradient id="portalBeamGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#9ef0a8" stopOpacity="0.35" />
                <stop offset="60%" stopColor="#9ef0a8" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#9ef0a8" stopOpacity="0" />
              </linearGradient>
            </defs>

            <rect x="6" y="6" width="348" height="163" stroke="#9ef0a8" strokeOpacity="0.25" strokeDasharray="3 3" />
            <text x="14" y="19" fill="#9ef0a8" fontSize="8" fontFamily="monospace" opacity="0.8">
              ZENTRANSRIS MK-II // УСТАНОВКА И РАЗЛОМ
            </text>

            <rect x="138" y="28" width="84" height="106" fill="url(#portalBeamGrad)">
              <animate attributeName="opacity" values="0.35;0.85;0.35" dur="2.6s" repeatCount="indefinite" />
            </rect>

            <g stroke="#9ef0a8" strokeWidth="1.2">
              <rect x="92" y="26" width="18" height="114" fill="rgba(158, 240, 168, 0.05)" />
              <polyline points="92,38 110,56 92,74 110,92 92,110 110,128" strokeOpacity="0.55" />
              <rect x="88" y="136" width="26" height="8" fill="rgba(158, 240, 168, 0.16)" />

              <rect x="250" y="26" width="18" height="114" fill="rgba(158, 240, 168, 0.05)" />
              <polyline points="268,38 250,56 268,74 250,92 268,110 250,128" strokeOpacity="0.55" />
              <rect x="246" y="136" width="26" height="8" fill="rgba(158, 240, 168, 0.16)" />

              <polyline points="134,132 128,84 122,76 128,68 134,84 139,132" fill="rgba(158, 240, 168, 0.12)" />
              <polyline points="226,132 232,84 238,76 232,68 226,84 221,132" fill="rgba(158, 240, 168, 0.12)" />

              <path d="M 114,138 L 126,126 L 234,126 L 246,138 L 242,148 L 118,148 Z" fill="rgba(158, 240, 168, 0.1)" />
              <ellipse cx="180" cy="135" rx="46" ry="9" fill="#09160d" />
              <ellipse cx="180" cy="135" rx="28" ry="5" strokeDasharray="3 2" />
            </g>

            <g fill="#9ef0a8">
              <circle cx="144" cy="135" r="2.6">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s" begin="0s" repeatCount="indefinite" />
              </circle>
              <circle cx="180" cy="131" r="2.6">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s" begin="0.4s" repeatCount="indefinite" />
              </circle>
              <circle cx="216" cy="135" r="2.6">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="1.8s" begin="0.8s" repeatCount="indefinite" />
              </circle>
            </g>

            <ellipse cx="180" cy="92" rx="16" ry="26" stroke="#e6ffe9" strokeWidth="1.4" fill="rgba(158, 240, 168, 0.14)">
              <animate attributeName="rx" values="13;19;13" dur="2.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;0.95;0.4" dur="2.6s" repeatCount="indefinite" />
            </ellipse>

            <g fontFamily="monospace" fontSize="7.5" fill="#9ef0a8">
              <line x1="144" y1="135" x2="54" y2="156" stroke="#9ef0a8" strokeOpacity="0.5" />
              <text x="14" y="162">ПЕРЕДАТЧИКИ (×3)</text>

              <line x1="180" y1="140" x2="262" y2="156" stroke="#9ef0a8" strokeOpacity="0.5" />
              <text x="265" y="162">РАСПРЕДЕЛИТЕЛЬ</text>
            </g>
          </svg>
        ) : (
          <svg
            width="360"
            height="145"
            viewBox="0 0 360 145"
            fill="none"
            style={{ filter: "drop-shadow(0 0 6px rgba(158, 240, 168, 0.2))", display: "block" }}
          >
            <rect x="6" y="6" width="348" height="133" stroke="#9ef0a8" strokeOpacity="0.25" strokeDasharray="3 3" />
            <text x="14" y="19" fill="#9ef0a8" fontSize="8" fontFamily="monospace" opacity="0.8">
              ARCHITECTURE // КОНТУР УПРАВЛЕНИЯ И БАЛАНСИРОВКИ
            </text>

            <g stroke="#9ef0a8" strokeWidth="1.2">
              <rect x="26" y="38" width="44" height="30" rx="2" fill="rgba(158, 240, 168, 0.1)" />
              <rect x="30" y="42" width="36" height="20" fill="#09160d" />
              <line x1="34" y1="48" x2="56" y2="48" strokeOpacity="0.7" />
              <line x1="34" y1="53" x2="62" y2="53" strokeOpacity="0.5" />
              <line x1="34" y1="58" x2="50" y2="58" strokeOpacity="0.5" />
              <polygon points="24,72 72,72 76,81 20,81" fill="rgba(158, 240, 168, 0.14)" />
              <polygon points="22,85 74,85 78,94 18,94" fill="rgba(158, 240, 168, 0.14)" />

              <rect x="158" y="34" width="44" height="31" fill="rgba(158, 240, 168, 0.08)" />
              <rect x="158" y="67" width="44" height="31" fill="rgba(158, 240, 168, 0.08)" />
              <line x1="164" y1="42" x2="178" y2="42" />
              <line x1="164" y1="48" x2="178" y2="48" />
              <line x1="164" y1="54" x2="178" y2="54" />
              <line x1="164" y1="75" x2="178" y2="75" />
              <line x1="164" y1="81" x2="178" y2="81" />
              <line x1="164" y1="87" x2="178" y2="87" />

              <rect x="282" y="38" width="6" height="56" fill="rgba(158, 240, 168, 0.08)" />
              <rect x="332" y="38" width="6" height="56" fill="rgba(158, 240, 168, 0.08)" />
              <ellipse cx="310" cy="89" rx="22" ry="6" fill="rgba(158, 240, 168, 0.16)" />
              <ellipse cx="310" cy="64" rx="8" ry="14" strokeDasharray="3 2">
                <animate attributeName="opacity" values="0.25;1;0.25" dur="2.2s" repeatCount="indefinite" />
              </ellipse>
            </g>

            <g fill="#9ef0a8">
              <circle cx="192" cy="42" r="1.8">
                <animate attributeName="opacity" values="0.2;1;0.2" dur="1.1s" repeatCount="indefinite" />
              </circle>
              <circle cx="192" cy="54" r="1.8">
                <animate attributeName="opacity" values="1;0.2;1" dur="1.1s" repeatCount="indefinite" />
              </circle>
              <circle cx="192" cy="75" r="1.8">
                <animate attributeName="opacity" values="0.2;1;0.2" dur="1.4s" repeatCount="indefinite" />
              </circle>
            </g>

            <g stroke="#9ef0a8" strokeWidth="1.2" strokeDasharray="3 3">
              <line x1="78" y1="66" x2="154" y2="66" />
              <line x1="206" y1="66" x2="278" y2="66" />
            </g>

            <circle cx="78" cy="66" r="2.5" fill="#e6ffe9">
              <animate attributeName="cx" values="78;154" dur="1.4s" repeatCount="indefinite" />
            </circle>
            <circle cx="206" cy="66" r="2.5" fill="#e6ffe9">
              <animate attributeName="cx" values="206;278" dur="1.4s" begin="0.5s" repeatCount="indefinite" />
            </circle>

            <g fontFamily="monospace" fontSize="7.5" textAnchor="middle" fill="#9ef0a8">
              <text x="48" y="112" fill="#e6ffe9">ТЕРМИНАЛ ВВОДА</text>
              <text x="48" y="122" fontSize="6.8" opacity="0.75">КООРДИНАТЫ А / Б</text>

              <text x="180" y="112" fill="#e6ffe9">СЕРВЕРА ПОДДЕРЖКИ</text>
              <text x="180" y="122" fontSize="6.8" opacity="0.75">БАЛАНС НАГРУЗКИ</text>

              <text x="310" y="112" fill="#e6ffe9">СТАНЦИЯ МК-II</text>
              <text x="310" y="122" fontSize="6.8" opacity="0.75">ГЕНЕРАЦИЯ МОСТА</text>
            </g>
          </svg>
        )}
      </div>
    </div>
  );
}


function MitechHudGraphic({ orderStyle }: { orderStyle?: React.CSSProperties }) {
  const ecgPath =
    "M 198,57 L 208,57 L 212,51 L 216,61 L 220,39 L 224,73 L 228,53 L 233,57 L 254,57 L 258,48 L 262,64 L 267,34 L 272,78 L 277,51 L 283,57 L 304,57 L 308,52 L 312,60 L 316,42 L 320,70 L 324,54 L 329,57 L 342,57";

  return (
    <div
      className="reveal"
      style={{
        ...orderStyle,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "14px",
        marginBottom: "14px",
        border: "1px solid rgba(158, 240, 168, 0.2)",
        backgroundColor: "rgba(9, 22, 13, 0.65)",
      }}
    >
      <div className="symbol-glitch atom-visual-glitch" style={{ ...orderStyle, width: "100%", maxWidth: "380px" }}>
        <svg
          viewBox="0 0 360 165"
          style={{ width: "100%", height: "auto", display: "block", filter: "drop-shadow(0 0 6px rgba(158, 240, 168, 0.2))" }}
          fill="none"
        >
          <defs>
            <linearGradient id="ecgTrailGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#9ef0a8" stopOpacity="0.12" />
              <stop offset="55%" stopColor="#9ef0a8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#e6ffe9" stopOpacity="1" />
            </linearGradient>
            <mask id="ecgSweepMask">
              <rect x="196" y="30" width="148" height="54" fill="black" />
              <rect x="126" y="30" width="72" height="54" fill="url(#ecgTrailGrad)">
                <animate attributeName="x" from="126" to="344" dur="2.6s" repeatCount="indefinite" />
              </rect>
            </mask>
          </defs>

          <rect x="6" y="6" width="168" height="153" stroke="#9ef0a8" strokeOpacity="0.25" strokeDasharray="3 3" />
          <text x="14" y="19" fill="#9ef0a8" fontSize="8" fontFamily="monospace" opacity="0.8">
            FRAME // КАРКАС C-8
          </text>

          <g stroke="#9ef0a8" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="2 2">
            <circle cx="90" cy="36" r="8" />
            <path d="M72 48 L108 48 L112 88 L68 88 Z" />
            <path d="M72 88 L70 146 L84 146 L88 102 L92 102 L96 146 L110 146 L108 88" />
          </g>

          <g stroke="#9ef0a8" strokeWidth="1.4">
            <rect x="77" y="46" width="26" height="24" rx="2" fill="rgba(158, 240, 168, 0.16)" />
            <line x1="90" y1="70" x2="90" y2="89" strokeWidth="2.5" strokeDasharray="3 2" />
            <rect x="68" y="86" width="44" height="5" fill="rgba(158, 240, 168, 0.2)" />
            <polyline points="77,50 56,62 50,92" fill="none" />
            <polyline points="103,50 124,62 130,92" fill="none" />
            <polyline points="68,89 65,118 67,148" fill="none" />
            <polyline points="112,89 115,118 113,148" fill="none" />
            <circle cx="56" cy="62" r="2.5" fill="#09160d" />
            <circle cx="124" cy="62" r="2.5" fill="#09160d" />
            <circle cx="65" cy="118" r="3" fill="#09160d" />
            <circle cx="115" cy="118" r="3" fill="#09160d" />
          </g>

          <rect x="186" y="6" width="168" height="153" stroke="#9ef0a8" strokeOpacity="0.25" strokeDasharray="3 3" />
          <text x="194" y="19" fill="#9ef0a8" fontSize="8" fontFamily="monospace" opacity="0.8">
            PHOENIX // РЕАНИМАЦИЯ
          </text>

          <rect x="196" y="30" width="148" height="54" fill="rgba(158, 240, 168, 0.04)" stroke="#9ef0a8" strokeOpacity="0.3" />
          <line x1="196" y1="57" x2="344" y2="57" stroke="#9ef0a8" strokeOpacity="0.15" />

          <path
            d={ecgPath}
            fill="none"
            stroke="#9ef0a8"
            strokeOpacity="0.16"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />

          <path
            d={ecgPath}
            fill="none"
            stroke="#9ef0a8"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeLinecap="round"
            mask="url(#ecgSweepMask)"
          />

          <g fontFamily="monospace" fontSize="8" fill="#9ef0a8">
            <text x="196" y="102">АДРЕНАЛИН:</text>
            <rect x="262" y="95" width="80" height="7" stroke="#9ef0a8" strokeOpacity="0.5" />
            <rect x="263" y="96" width="64" height="5" fill="#9ef0a8">
              <animate attributeName="opacity" values="0.5;1;0.5" dur="1.8s" repeatCount="indefinite" />
            </rect>

            <text x="196" y="120">ГЕМОСТАТ:</text>
            <rect x="262" y="113" width="80" height="7" stroke="#9ef0a8" strokeOpacity="0.5" />
            <rect x="263" y="114" width="72" height="5" fill="#9ef0a8" fillOpacity="0.85" />

            <text x="196" y="142" fill="#e6ffe9">
              ЦИКЛ АВТОНОМНОСТИ: ~2.5 Ч
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}



  
function WeaponHudGraphic({
  weaponIndex,
  orderStyle,
}: {
  weaponIndex: number;
  orderStyle?: React.CSSProperties;
}) {
  return (
    <div
      className="reveal"
      style={{
        ...orderStyle,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "14px",
        marginBottom: "14px",
        border: "1px solid rgba(158, 240, 168, 0.2)",
        backgroundColor: "rgba(9, 22, 13, 0.65)",
      }}
    >
        <div className="symbol-glitch atom-visual-glitch hud-svg-wrap" style={orderStyle}>
        {weaponIndex === 0 && (
          <svg
            width="360"
            height="135"
            viewBox="0 0 360 135"
            fill="none"
            xmlns="http://w3.org"
            style={{ filter: "drop-shadow(0 0 6px rgba(158, 240, 168, 0.2))", display: "block" }}
          >
            <rect x="6" y="6" width="348" height="123" stroke="#9ef0a8" strokeOpacity="0.25" strokeDasharray="3 3" />
            <text x="14" y="19" fill="#9ef0a8" fontSize="8" fontFamily="monospace" opacity="0.8">
              PLASMA // МАГНИТНЫЙ КОНТУР И СГУСТОК
            </text>

            <g stroke="#9ef0a8" strokeWidth="1.2">
              <path d="M24 58 L74 58 L84 50 L185 50 L205 56 L262 56 L262 68 L205 68 L185 78 L98 78 L88 98 L76 96 L84 78 L62 78 L54 88 L24 88 Z" fill="rgba(158, 240, 168, 0.06)" />
              <line x1="125" y1="78" x2="125" y2="88" />
              <line x1="133" y1="78" x2="133" y2="88" />
              <line x1="141" y1="78" x2="141" y2="88" />
              <line x1="149" y1="78" x2="149" y2="88" />
              <line x1="224" y1="51" x2="224" y2="73" />
              <line x1="234" y1="52" x2="234" y2="72" />
              <line x1="244" y1="53" x2="244" y2="71" />
            </g>

            <g fill="#9ef0a8">
              <rect x="112" y="40" width="12" height="9" rx="1">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="1.6s" begin="0s" repeatCount="indefinite" />
              </rect>
              <rect x="132" y="40" width="12" height="9" rx="1">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="1.6s" begin="0.3s" repeatCount="indefinite" />
              </rect>
              <rect x="152" y="40" width="12" height="9" rx="1">
                <animate attributeName="opacity" values="0.3;1;0.3" dur="1.6s" begin="0.6s" repeatCount="indefinite" />
              </rect>
            </g>

            <ellipse cx="272" cy="62" rx="4" ry="7" stroke="#9ef0a8" strokeWidth="1.5" fill="rgba(158, 240, 168, 0.35)">
              <animate attributeName="cx" values="268;342" dur="1.4s" repeatCount="indefinite" />
              <animate attributeName="rx" values="3;8" dur="1.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0" dur="1.4s" repeatCount="indefinite" />
            </ellipse>
          </svg>
        )}

        {weaponIndex === 1 && (
          <svg
            width="360"
            height="135"
            viewBox="0 0 360 135"
            fill="none"
            xmlns="http://w3.org"
            style={{ filter: "drop-shadow(0 0 6px rgba(158, 240, 168, 0.2))", display: "block" }}
          >
            <rect x="6" y="6" width="348" height="123" stroke="#9ef0a8" strokeOpacity="0.25" strokeDasharray="3 3" />
            <text x="14" y="19" fill="#9ef0a8" fontSize="8" fontFamily="monospace" opacity="0.8">
              AR4 // КОНВЕРГЕНЦИЯ ЛУЧЕЙ (600–1000 НМ)
            </text>

            <g stroke="#9ef0a8" strokeWidth="1.2">
              <path d="M24 58 L78 58 L84 68 L66 86 L24 86 Z" fill="rgba(158, 240, 168, 0.06)" />
              <path d="M84 48 L228 48 L234 64 L84 64 Z" fill="rgba(158, 240, 168, 0.1)" />
              <path d="M92 64 L84 94 L96 96 L104 64" />
              <rect x="132" y="66" width="54" height="11" rx="2" fill="rgba(158, 240, 168, 0.14)" />
              <path d="M102 84 L232 84 L232 64" />
            </g>

            <g fill="#9ef0a8" fillOpacity="0.7">
              <polygon points="120,52 128,50 128,54" />
              <polygon points="120,56 128,54 128,58" />
              <polygon points="120,60 128,58 128,62" />
            </g>

            <g stroke="#9ef0a8" strokeWidth="1">
              <line x1="130" y1="52" x2="234" y2="56" strokeOpacity="0.6" />
              <line x1="130" y1="56" x2="234" y2="56" strokeOpacity="0.8" />
              <line x1="130" y1="60" x2="234" y2="56" strokeOpacity="0.6" />
            </g>
            <line x1="236" y1="56" x2="346" y2="56" stroke="#9ef0a8" strokeWidth="2.2">
              <animate attributeName="opacity" values="0;1;0;1;0" dur="0.9s" repeatCount="indefinite" />
            </line>
          </svg>
        )}

        {weaponIndex === 2 && (
          <svg
            width="360"
            height="135"
            viewBox="0 0 360 135"
            fill="none"
            xmlns="http://w3.org"
            style={{ filter: "drop-shadow(0 0 6px rgba(158, 240, 168, 0.2))", display: "block" }}
          >
            <rect x="6" y="6" width="348" height="123" stroke="#9ef0a8" strokeOpacity="0.25" strokeDasharray="3 3" />
            <text x="14" y="19" fill="#9ef0a8" fontSize="8" fontFamily="monospace" opacity="0.8">
              RELSATRON // НАКОПЛЕНИЕ ЗАРЯДА И РАЗГОН
            </text>

            <g stroke="#9ef0a8" strokeWidth="1.2">
              <path d="M22 58 L78 58 L88 52 L114 52 L114 82 L88 82 L78 100 L68 98 L74 82 L22 86 Z" fill="rgba(158, 240, 168, 0.06)" />
              <rect x="114" y="54" width="164" height="5" fill="rgba(158, 240, 168, 0.12)" />
              <rect x="114" y="74" width="164" height="5" fill="rgba(158, 240, 168, 0.12)" />
              <line x1="278" y1="52" x2="278" y2="81" />
            </g>

            {[124, 146, 168, 190, 212, 234].map((xPos, idx) => (
              <rect key={xPos} x={xPos} y="41" width="9" height="11" stroke="#9ef0a8" fill="#9ef0a8" fillOpacity="0.2">
                <animate
                  attributeName="fill-opacity"
                  values="0.1;0.95;0.1"
                  dur="1.5s"
                  begin={`${idx * 0.15}s`}
                  repeatCount="indefinite"
                />
              </rect>
            ))}

            <rect x="120" y="63" width="14" height="6" fill="#e6ffe9">
              <animate attributeName="x" values="120;120;345" keyTimes="0;0.55;1" dur="1.5s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;1;0" keyTimes="0;0.6;1" dur="1.5s" repeatCount="indefinite" />
            </rect>
          </svg>
        )}
      </div>
    </div>
  );
}


  
function ExosuitHudGraphic({ orderStyle }: { orderStyle?: React.CSSProperties }) {
  return (
    <div
      className="reveal"
      style={{
        ...orderStyle,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "14px",
        marginBottom: "14px",
        border: "1px solid rgba(158, 240, 168, 0.2)",
        backgroundColor: "rgba(9, 22, 13, 0.65)",
      }}
    >
        <div className="symbol-glitch atom-visual-glitch hud-svg-wrap" style={orderStyle}>
        <svg
          width="360"
          height="170"
          viewBox="0 0 360 170"
          fill="none"
          style={{ filter: "drop-shadow(0 0 6px rgba(158, 240, 168, 0.2))", display: "block" }}
        >
          <defs>
            <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9ef0a8" stopOpacity="0" />
              <stop offset="50%" stopColor="#9ef0a8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#9ef0a8" stopOpacity="0" />
            </linearGradient>
          </defs>

          <rect x="8" y="8" width="164" height="154" stroke="#9ef0a8" strokeOpacity="0.25" strokeDasharray="3 3" />
          <text x="16" y="21" fill="#9ef0a8" fontSize="8" fontFamily="monospace" opacity="0.8">
            SUIT // РАЗВЕДЧИК
          </text>

          <g stroke="#9ef0a8" strokeWidth="1.2">
            <path d="M76 42 L104 42 L114 54 L108 88 L72 88 L66 54 Z" fill="rgba(158, 240, 168, 0.08)" />
            <line x1="74" y1="56" x2="106" y2="56" strokeOpacity="0.5" />
            <line x1="73" y1="65" x2="107" y2="65" strokeOpacity="0.5" />
            <line x1="74" y1="74" x2="106" y2="74" strokeOpacity="0.5" />
            <path d="M66 54 L53 64 L50 96 L59 98 L64 72" fill="rgba(158, 240, 168, 0.06)" />
            <circle cx="57" cy="68" r="5" strokeOpacity="0.85" />
            <path d="M114 54 L127 64 L130 96 L121 98 L116 72" fill="rgba(158, 240, 168, 0.06)" />
            <path d="M74 88 L71 146 L84 146 L88 104 L92 104 L96 146 L109 146 L106 88 Z" fill="rgba(158, 240, 168, 0.06)" />
            <rect x="72" y="116" width="11" height="8" fill="#9ef0a8" fillOpacity="0.2" />
            <rect x="97" y="116" width="11" height="8" fill="#9ef0a8" fillOpacity="0.2" />
          </g>

          <circle cx="90" cy="65" r="2.5" fill="#9ef0a8">
            <animate attributeName="opacity" values="0.2;1;0.2" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="57" cy="68" r="2" fill="#9ef0a8">
            <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" />
          </circle>

          <rect x="14" y="34" width="152" height="14" fill="url(#scanGrad)">
            <animate attributeName="y" values="34;138;34" dur="3.6s" repeatCount="indefinite" />
          </rect>

          <rect x="188" y="8" width="164" height="154" stroke="#9ef0a8" strokeOpacity="0.25" strokeDasharray="3 3" />
          <text x="196" y="21" fill="#9ef0a8" fontSize="8" fontFamily="monospace" opacity="0.8">
            OPTICS // V2MA - V3MA
          </text>

          <g stroke="#9ef0a8" strokeWidth="1.3">
            <path d="M244 82 C244 48, 296 48, 296 82 L292 118 L270 132 L248 118 Z" fill="rgba(158, 240, 168, 0.07)" />
            <path d="M254 54 L286 54 L282 72 L258 72 Z" fill="rgba(158, 240, 168, 0.14)" />
            <circle cx="270" cy="68" r="5.5" fill="#09160d" />
            <circle cx="255" cy="82" r="5.5" fill="#09160d" />
            <circle cx="285" cy="82" r="5.5" fill="#09160d" />
            <circle cx="247" cy="112" r="10" fill="rgba(158, 240, 168, 0.12)" />
            <circle cx="247" cy="112" r="5.5" />
            <circle cx="293" cy="112" r="10" fill="rgba(158, 240, 168, 0.12)" />
            <circle cx="293" cy="112" r="5.5" />
          </g>

          <g fill="#9ef0a8">
            <circle cx="270" cy="68" r="2.2">
              <animate attributeName="opacity" values="0.35;1;0.35" dur="2.2s" repeatCount="indefinite" />
            </circle>
            <circle cx="255" cy="82" r="2.2">
              <animate attributeName="opacity" values="0.35;1;0.35" dur="2.2s" repeatCount="indefinite" />
            </circle>
            <circle cx="285" cy="82" r="2.2">
              <animate attributeName="opacity" values="0.35;1;0.35" dur="2.2s" repeatCount="indefinite" />
            </circle>
          </g>

          <line x1="296" y1="82" x2="322" y2="74" stroke="#9ef0a8" strokeOpacity="0.6" strokeWidth="0.9" />
          <text x="325" y="76" fill="#9ef0a8" fontSize="7.5" fontFamily="monospace">ПНВ</text>
          <line x1="303" y1="112" x2="322" y2="112" stroke="#9ef0a8" strokeOpacity="0.6" strokeWidth="0.9" />
          <text x="325" y="114" fill="#9ef0a8" fontSize="7.5" fontFamily="monospace">СЖО</text>
        </svg>
      </div>
    </div>
  );
}

function AtomEmblem({ orderStyle }: { orderStyle?: React.CSSProperties }) {
  return (
    <div
      className="reveal atom-emblem-box"
      style={{
        ...orderStyle,
        display: "flex",
        alignItems: "center",
        gap: "20px",
        padding: "14px 16px",
        marginBottom: "14px",
        border: "1px solid rgba(158, 240, 168, 0.16)",
        backgroundColor: "rgba(158, 240, 168, 0.02)",
      }}
    >
      <style>{`
        @keyframes atom-pulse {
          0%, 100% { filter: drop-shadow(0 0 6px rgba(158, 240, 168, 0.25)); }
          50% { filter: drop-shadow(0 0 12px rgba(158, 240, 168, 0.55)); }
        }
        @keyframes atom-hud-glitch {
          0% {
            opacity: 0;
            transform: translate(-5px, 2px) skewX(6deg);
            filter: brightness(1.9) drop-shadow(-3px 0 rgba(158, 240, 168, 0.8));
          }
          18% {
            opacity: 0.85;
            transform: translate(4px, -1px) skewX(-5deg);
            filter: brightness(0.65) drop-shadow(3px 0 rgba(158, 240, 168, 0.6));
          }
          34% {
            opacity: 0.25;
            transform: translate(-2px, 0) skewX(3deg);
          }
          52% {
            opacity: 1;
            transform: translate(2px, 1px) skewX(-2deg);
            filter: brightness(1.5);
          }
          72% {
            opacity: 0.75;
            transform: translate(-1px, 0);
          }
          100% {
            opacity: 1;
            transform: translate(0, 0) skewX(0deg);
            filter: none;
          }
        }
        .atom-lambda-core {
          animation: atom-pulse 3.5s ease-in-out infinite;
        }
        .atom-visual-glitch {
          animation: atom-hud-glitch 0.48s steps(2, end) both;
          animation-delay: calc(var(--symbol-order, 3) * 45ms);
        }
      `}</style>

      <div className="symbol-glitch atom-visual-glitch" style={{ ...orderStyle, flexShrink: 0 }}>
        <svg
          viewBox="0 0 220 220"
          width="104"
          height="104"
          aria-label="Анимированная эмблема А.Т.О.М"
          style={{ display: "block", overflow: "visible" }}
        >
          <defs>
            <path
              id="orbit-path"
              d="M -90,0 A 90,34 0 1,1 90,0 A 90,34 0 1,1 -90,0"
            />
            <filter id="electron-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <circle
            cx="110"
            cy="110"
            r="98"
            fill="none"
            stroke="rgba(158, 240, 168, 0.4)"
            strokeWidth="1.8"
            strokeDasharray="6 3"
          />
          <circle
            cx="110"
            cy="110"
            r="93"
            fill="none"
            stroke="rgba(158, 240, 168, 0.2)"
            strokeWidth="1"
          />

          <g transform="translate(110, 110) rotate(-22)">
            <ellipse
              cx="0"
              cy="0"
              rx="90"
              ry="34"
              fill="none"
              stroke="rgba(158, 240, 168, 0.38)"
              strokeWidth="1.6"
            />
            <circle r="5.5" fill="#07110a" stroke="#9ef0a8" strokeWidth="2.2" filter="url(#electron-glow)">
              <animateMotion dur="5.2s" repeatCount="indefinite">
                <mpath href="#orbit-path" />
              </animateMotion>
            </circle>
            <circle r="2" fill="#e6ffe9">
              <animateMotion dur="5.2s" repeatCount="indefinite">
                <mpath href="#orbit-path" />
              </animateMotion>
            </circle>
          </g>

          <g transform="translate(110, 110) rotate(42)">
            <ellipse
              cx="0"
              cy="0"
              rx="90"
              ry="34"
              fill="none"
              stroke="rgba(158, 240, 168, 0.38)"
              strokeWidth="1.6"
            />
            <circle r="5.5" fill="#07110a" stroke="#9ef0a8" strokeWidth="2.2" filter="url(#electron-glow)">
              <animateMotion dur="6.4s" begin="-2.1s" repeatCount="indefinite">
                <mpath href="#orbit-path" />
              </animateMotion>
            </circle>
            <circle r="2" fill="#e6ffe9">
              <animateMotion dur="6.4s" begin="-2.1s" repeatCount="indefinite">
                <mpath href="#orbit-path" />
              </animateMotion>
            </circle>
          </g>

          <g transform="translate(110, 110) rotate(76)">
            <ellipse
              cx="0"
              cy="0"
              rx="90"
              ry="34"
              fill="none"
              stroke="rgba(158, 240, 168, 0.38)"
              strokeWidth="1.6"
            />
            <circle r="5.5" fill="#07110a" stroke="#9ef0a8" strokeWidth="2.2" filter="url(#electron-glow)">
              <animateMotion dur="5.8s" begin="-4.0s" repeatCount="indefinite">
                <mpath href="#orbit-path" />
              </animateMotion>
            </circle>
            <circle r="2" fill="#e6ffe9">
              <animateMotion dur="5.8s" begin="-4.0s" repeatCount="indefinite">
                <mpath href="#orbit-path" />
              </animateMotion>
            </circle>
          </g>

          <path
            className="atom-lambda-core"
            d="M 76 46 H 106 L 146 164 H 168 V 180 H 130 L 106 108 L 76 180 H 52 L 96 84 L 88 62 H 76 Z"
            fill="#9ef0a8"
          />
        </svg>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
        <span
          className="symbol-glitch"
          style={{
            ...orderStyle,
            fontSize: "11px",
            letterSpacing: "0.14em",
            color: "#9ef0a8",
            textTransform: "uppercase",
          }}
        >
          // ИДЕНТИФИКАТОР ПОДРАЗДЕЛЕНИЯ
        </span>
        <strong
          className="symbol-glitch"
          style={{ ...orderStyle, fontSize: "15px", color: "#e6ffe9", fontWeight: 600 }}
        >
          Кодекс Аксессоров — Разведывательная ячейка Сектора 8
        </strong>
        <span
          className="symbol-glitch"
          style={{ ...orderStyle, fontSize: "12.5px", color: "rgba(255, 255, 255, 0.72)" }}
        >
          Гайд для сотрудников А.Т.О.М и ознакомительный курс по регламенту сектора
        </span>
      </div>
    </div>
  );
}

function HierarchyTree({ orderStyle }: { orderStyle?: React.CSSProperties }) {
  return (
    <div
      className="reveal"
      style={{
        ...orderStyle,
        marginBottom: "14px",
        padding: "12px",
        border: "1px solid rgba(158, 240, 168, 0.16)",
        backgroundColor: "rgba(158, 240, 168, 0.02)",
        overflowX: "auto",
      }}
    >
      <div className="symbol-glitch atom-visual-glitch" style={orderStyle}>
        <svg
          viewBox="0 0 760 520"
          style={{ width: "100%", minWidth: "560px", height: "auto", display: "block" }}
          aria-label="Схема иерархии ячейки А.Т.О.М"
        >
          <defs>
            <marker
              id="arrow-green"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#9ef0a8" />
            </marker>
          </defs>

          <g stroke="rgba(158, 240, 168, 0.55)" strokeWidth="1.5" fill="none">
            <line x1="380" y1="42" x2="380" y2="62" markerEnd="url(#arrow-green)" />
            <line x1="380" y1="104" x2="380" y2="454" markerEnd="url(#arrow-green)" />
            <polyline points="380,118 185,118 185,138" markerEnd="url(#arrow-green)" />
            <polyline points="380,118 575,118 575,138" markerEnd="url(#arrow-green)" />

            <line x1="185" y1="182" x2="185" y2="204" markerEnd="url(#arrow-green)" />
            <polyline points="185,244 105,244 105,264" markerEnd="url(#arrow-green)" />
            <polyline points="185,244 265,244 265,264" markerEnd="url(#arrow-green)" />
            <line x1="175" y1="282" x2="195" y2="282" markerEnd="url(#arrow-green)" />
            <polyline points="105,300 105,334 125,334" markerEnd="url(#arrow-green)" />
            <polyline points="265,300 265,314 185,314 185,320" markerEnd="url(#arrow-green)" />
            <line x1="185" y1="354" x2="185" y2="374" markerEnd="url(#arrow-green)" />
            <line x1="185" y1="408" x2="185" y2="428" markerEnd="url(#arrow-green)" />

            <line x1="575" y1="182" x2="575" y2="204" markerEnd="url(#arrow-green)" />
            <line x1="575" y1="238" x2="575" y2="258" markerEnd="url(#arrow-green)" />
            <line x1="505" y1="221" x2="384" y2="221" strokeDasharray="4 3" markerEnd="url(#arrow-green)" />
            <polyline points="575,292 495,292 495,314" markerEnd="url(#arrow-green)" />
            <polyline points="575,292 655,292 655,314" markerEnd="url(#arrow-green)" />
            <line x1="565" y1="332" x2="585" y2="332" markerEnd="url(#arrow-green)" />
            <polyline points="655,350 655,366 384,366" strokeDasharray="4 3" markerEnd="url(#arrow-green)" />
            <polyline points="495,350 495,388 575,388 575,404" markerEnd="url(#arrow-green)" />
            <polyline points="655,350 655,388 575,388" />
          </g>

          <g fontFamily="monospace" fontSize="11" textAnchor="middle" fill="#e6ffe9">
            <rect x="290" y="10" width="180" height="32" fill="#09160d" stroke="#9ef0a8" strokeWidth="1.5" />
            <text x="380" y="30" fontWeight="600">Руководитель ячейки</text>

            <rect x="280" y="64" width="200" height="38" fill="#09160d" stroke="#9ef0a8" strokeWidth="1.5" />
            <text x="380" y="80">Заместитель</text>
            <text x="380" y="94">Руководителя ячейки</text>

            <polygon points="125,140 245,140 245,172 185,184 125,172" fill="#0d2113" stroke="#9ef0a8" strokeWidth="1.8" />
            <text x="185" y="164" fill="#9ef0a8" fontWeight="700" fontSize="13">NET</text>

            <polygon points="515,140 635,140 635,172 575,184 515,172" fill="#0d2113" stroke="#9ef0a8" strokeWidth="1.8" />
            <text x="575" y="164" fill="#9ef0a8" fontWeight="700" fontSize="13">WARD</text>

            <polygon points="315,456 445,456 445,490 380,504 315,490" fill="#0d2113" stroke="#9ef0a8" strokeWidth="1.8" />
            <text x="380" y="482" fill="#9ef0a8" fontWeight="700" fontSize="13">SIGHT</text>

            <rect x="110" y="206" width="150" height="32" fill="#09160d" stroke="rgba(158, 240, 168, 0.7)" />
            <text x="185" y="226">Научный руководитель</text>

            <rect x="35" y="266" width="140" height="32" fill="#09160d" stroke="rgba(158, 240, 168, 0.55)" />
            <text x="105" y="286">Научный советник</text>

            <rect x="197" y="266" width="136" height="32" fill="#09160d" stroke="rgba(158, 240, 168, 0.55)" />
            <text x="265" y="286">Эксперт</text>

            <rect x="127" y="322" width="116" height="32" fill="#09160d" stroke="rgba(158, 240, 168, 0.45)" />
            <text x="185" y="342">Лаборант</text>

            <rect x="127" y="376" width="116" height="32" fill="#09160d" stroke="rgba(158, 240, 168, 0.45)" />
            <text x="185" y="396">Специалист</text>

            <rect x="127" y="430" width="116" height="32" fill="#09160d" stroke="rgba(158, 240, 168, 0.35)" />
            <text x="185" y="450">Аспирант</text>

            <rect x="505" y="206" width="140" height="32" fill="#09160d" stroke="rgba(158, 240, 168, 0.7)" />
            <text x="575" y="226">Куратор</text>

            <rect x="505" y="260" width="140" height="32" fill="#09160d" stroke="rgba(158, 240, 168, 0.55)" />
            <text x="575" y="280">Интендант</text>

            <rect x="425" y="316" width="140" height="32" fill="#09160d" stroke="rgba(158, 240, 168, 0.45)" />
            <text x="495" y="336">Дознаватель</text>

            <rect x="587" y="316" width="136" height="32" fill="#09160d" stroke="rgba(158, 240, 168, 0.45)" />
            <text x="655" y="336">Инспектор</text>

            <rect x="505" y="406" width="140" height="32" fill="#09160d" stroke="rgba(158, 240, 168, 0.35)" />
            <text x="575" y="426">Надсмотрщик</text>
          </g>
        </svg>
      </div>
    </div>
  );
}

const sections: Section[] = [
  {
    label: "Главная",
    index: "01",
    title: "А.Т.О.М",
    intro: "Активный модуль архива - А.М.А",
    entries: [
      {
        heading: "Информация",
        body: "Всё увиденное здесь строго конфиденциально. Распространение информации за пределы организации без согласования запрещено. Ваши работы и документы могут содержать материалы архива только при условии, что к ним исключен доступ посторонних лиц.",
      },
      {
        heading: "Дополнение",
        body: "Наименования объектов являются условными и не согласованы со штабом. В целях защиты информации используйте их только во внутренних диалогах организации.",
      },
      {
        heading: "Статус",
        body: "Модуль архива расширяется и дополняется действующими сотрудниками [Чарли Бойд — Проницатель]. Запрос на доступ к редактированию подается и рассматривается исключительно через высшее руководство сектора C-8.",
      },
    ],
    command: "boot --mode focused",
  },
  {
    label: "Кодекс",
    index: "02",
    title: "Кодекс Аксессоров (C-8)",
    intro:
      "Ознакомительный курс, внутренний устав, протоколы безопасности, хроника Сектора 8 и иерархия разведывательной ячейки А.Т.О.М",
    layout: "specs",
    filters: ["ВСЕ", "УСТАВ И САНКЦИИ", "БУНКЕР И ПОРТАЛ", "ХРОНИКА", "СТРУКТУРА"],
    entries: [
      {
        category: "ДОКТРИНА ПОДРАЗДЕЛЕНИЯ",
        filterGroup: "УСТАВ И САНКЦИИ",
        visual: "atom-emblem",
        heading: "Предназначение ячейки А.Т.О.М",
        body: "Подразделение выступает одновременно как научно-исследовательская структура и центр технического обеспечения разведывательной ячейки Сектора 8.",
        points: [
          "Адаптация технологий Альянса: исследование, освоение и переработка разработок захватчиков для обеспечения технологического превосходства и расширения возможностей личного состава.",
          "Изучение аномальных порталов: исследование нестандартных стадий развития портальной технологии, способной обеспечить мгновенное перемещение материи без ограничений и нестабильности стандартных систем Альянса.",
          "Модернизация снаряжения: техническая доработка вооружения, экипировки, средств связи и создание полевых модификаций для проведения разведывательных и специальных операций.",
        ],
      },
      {
        category: "ПОЛЕВОЙ УСТАВ",
        filterGroup: "УСТАВ И САНКЦИИ",
        heading: "Правила поведения сотрудников",
        body: "Базовый свод правил взаимодействия внутри организации и при контакте с внешними группировками в пределах Сектора 8.",
        points: [
          "Внешняя политика: запрещены оскорбления и бессмысленная агрессия в сторону других группировок, а также вмешательство в сторонние конфликты без разрешения и присутствия руководства.",
          "Режим секретности и субординация: категорически запрещено разглашение конфиденциальной информации, неуважительное отношение к Аксессорам, деструктивное поведение на совместных операциях и игнорирование приказов вышестоящих сотрудников.",
          "Ресурсы и лояльность: запрещена пустая трата ресурсов организации, вступление в чужие группировки на профессии АТОМ, а также воровство у нейтралов и любых организаций (исключение — официальные противники Атомов, например Альянс).",
        ],
      },
      {
        category: "РЕЖИМНЫЙ ОБЪЕКТ",
        filterGroup: "БУНКЕР И ПОРТАЛ",
        heading: "Правила безопасности бункера",
        body: "Регламент пропускного режима и поддержания целостности подземного комплекса.",
        points: [
          "Протокол применения оружия: разрешается открытие огня по чужаку с вооружением в руках в буферной зоне после предупреждения или при отказе покинуть бункер, если ему открыли дверь.",
          "Контроль доступа и герметичность: запрещено заводить чужаков на территорию бункера (кроме буферной зоны с веской причиной), игнорировать посторонних на базе, не закрывать за собой двери сразу и открывать их при наличии данных о присутствии Альянса снаружи.",
          "Технический и боевой режим: внутри и возле бункера запрещены стрельба, использование взрывчатки и прыжкового модуля (исключение — режим ЧС). Запрещено трогать красную кнопку управления «генератором», а также чинить или возводить массивные защитные объекты без одобрения руководства HEX.",
        ],
      },
      {
        category: "ПРОСТРАНСТВЕННЫЙ МОСТ",
        filterGroup: "БУНКЕР И ПОРТАЛ",
        heading: "Правила использования портала",
        body: "Телепорт — стратегический инструмент в военном и мирном ремесле; его эксплуатация строго регламентирована во избежание ущерба организации.",
        points: [
          "Ограничения маршрутов: запрещено использовать портал без веской причины, загружать координаты в город и подобные точки, а также телепортироваться на чужую базу без разрешения её членов (исключение — база нейтралов).",
          "Безопасность координат: запрещено телепортировать чужаков на базу АТОМ/HEX, устанавливать локаторы на саму базу, засорять память одинаковыми метками или вносить локаторы с названиями, не соответствующими реальной позиции.",
          "Сохранность установки: категорически запрещено вредить портальному устройству или самовольно разбирать его узлы.",
        ],
      },
      {
        category: "ДИСЦИПЛИНАРНЫЙ КОНТУР",
        filterGroup: "УСТАВ И САНКЦИИ",
        heading: "Система взысканий и поощрений",
        body: "Механизмы поддержания порядка, отработки нарушений и награждения отличившихся сотрудников.",
        points: [
          "Устное предупреждение: лёгкая мера от руководства или надсмотрщиков при первых незначительных нарушениях; при систематическом повторении переходит в выговор.",
          "Выговор: средняя мера наказания с наложением санкций. Для Учёных и Оперативников мера отработки определяется индивидуально представителями отдела WARD или руководящим составом. Снимается наличием Наградной метки.",
          "Отправка в Штаб (ноАтом): высшая мера наказания, назначаемая напрямую или автоматически при получении 3 выговоров. Нарушитель выводится из Сектора 8 в Штаб для разбирательств и выполнения назначенных отработок; возвращение возможно только по одобренной апелляции Высшего Руководства.",
          "Наградная метка и Титульная награда: выдаются по усмотрению руководства или за получение Титула. Позволяют запросить должностное вознаграждение, аннулировать действующий выговор или получить временный иммунитет от выговора (на 1 раз или на неделю после получения Титула).",
        ],
      },
      {
        category: "АРХИВНАЯ ХРОНИКА",
        filterGroup: "ХРОНИКА",
        heading: "История Аксессоров в 8 секторе",
        body: "Ключевые этапы закрепления и перебазирования разведывательной группы с момента прибытия в сектор.",
        points: [
          "Этап I — Союз с «Синим Лотосом»: по прибытии в сектор группа заключила договор о взаимопомощи с Хеклером. Повстанцы предоставили жильё и лабораторию «Электрона», а АТОМ обеспечил сопротивление технологиями и технической поддержкой.",
          "Этап II — Бункер Торговой Федерации «Лямбда»: после распада «Синего Лотоса» и последующего падения Торговой Федерации «Лямбда» ячейка заняла её оборудованный бункер, что позволило наладить логистику и устойчивую связь с Главным Штабом АТОМ.",
          "Этап III — Конфликт и переход под крыло HEX: после возвращения руководства «Лямбды» возникли разногласия из-за попыток втянуть ячейку в ненужную ей войну, в результате чего Аксессоры покинули бункер. По итогам переговоров с руководством HEX ячейка перебазировалась в их подземный комплекс для продолжения совместных исследований.",
        ],
      },
      {
        category: "ПОДРАЗДЕЛЕНИЯ ЯЧЕЙКИ",
        filterGroup: "СТРУКТУРА",
        heading: "Сводка об отделах: SIGHT, WARD, NET",
        body: "Ячейка разделена на три взаимосвязанных функциональных контура, обеспечивающих разведку, дисциплину и научные изыскания.",
        points: [
          "SIGHT (Оперативный отдел): самый многочисленный силовой контур ячейки. Выполняет разведку местности, сбор данных, сопровождение, поручения руководства и оперативное реагирование на угрозы.",
          "WARD (Отдел внутреннего контроля): служба дисциплины и надзора (в первую очередь за составом SIGHT). Выявляет нарушения, проводит разбирательства, назначает и контролирует исполнение отработок.",
          "NET (Научно-исследовательский отдел): интеллектуальное ядро ячейки. Изучает физику, химию, биологию, аномальные процессы, новые формы жизни и технологии захватчиков для их практического применения.",
        ],
      },
      {
        category: "ВЕРТИКАЛЬ ВЛАСТИ",
        filterGroup: "СТРУКТУРА",
        heading: "Высший и руководящий состав",
        body: "Ключевые управленческие должности, определяющие стратегию и порядок внутри ячейки. Примечание: злоупотребление правами на любой должности наказуемо.",
        points: [
          "Руководитель ячейки — Геннадий «Бороф» Сольный (SIGHT): высшее должностное лицо в Секторе 8. Определяет стратегию, распределяет полномочия и несёт конечную ответственность за все отделы.",
          "Заместитель Руководителя — Эмлин «Амон» Уайт (SIGHT): контролирует руководящий состав, координирует взаимодействие отделов и замещает Руководителя в его отсутствие.",
          "Куратор (руководитель WARD) — Кадзикуто Ода: отвечает за дисциплину и надзор за SIGHT; по положению стоит выше Научного руководителя и имеет приоритет в командовании SIGHT.",
          "Научные руководители (руководители NET) — Владислав «Метал» Вайняк, Arian Dorrel, Sasha «Гроб» Requiem: организуют исследования, проверяют научную документацию и следят за дисциплиной учёных.",
          "Приближенный: почётный внеиерархический статус (почётная отставка) за многолетнюю службу и особый вклад; сохраняет право вернуться к активной службе.",
        ],
      },
      {
        category: "ИЕРАРХИЯ WARD",
        filterGroup: "СТРУКТУРА",
        heading: "Должностная вертикаль службы контроля",
        body: "Последовательность подчинения внутри отдела внутреннего контроля: Куратор → Интендант → Инспектор / Дознаватель → Надсмотрщик.",
        points: [
          "Интендант: заместитель Куратора. Вправе проводить разбирательства в отношении сотрудников WARD и NET и командовать всеми нижестоящими позициями в иерархии.",
          "Инспектор: старший состав WARD. Проводит дисциплинарные разбирательства, контролирует подчинённых и командует отделом SIGHT в рамках полномочий.",
          "Дознаватель: подготовленный сотрудник, допущенный к самостоятельному проведению разбирательств и сбору сведений о нарушениях; права командования другими отделами не имеет.",
          "Надсмотрщик: стажёр отдела, осваивающий методы контроля; участвует в разбирательствах только с разрешения старшего состава без командных полномочий.",
        ],
      },
      {
        category: "ИЕРАРХИЯ NET",
        filterGroup: "СТРУКТУРА",
        heading: "Должностная вертикаль научного состава",
        body: "Последовательность подчинения внутри исследовательского корпуса: Научный руководитель → Научный советник / Эксперт → Лаборант → Специалист → Аспирант.",
        points: [
          "Научный советник: заместитель одного из научных руководителей; координирует работу учёных и замещает руководителя в его отсутствие.",
          "Эксперт: высококвалифицированный сотрудник с подтверждёнными достижениями; в отсутствие руководства вправе координировать отдел и отдавать распоряжения младшему составу.",
          "Лаборант: сотрудник, допущенный к самостоятельному проведению опытов и лабораторных работ; руководит младшим составом в отсутствие старших.",
          "Специалист: сотрудник с углублёнными знаниями, разрабатывающий рабочие методики и анализирующий данные; координирует младший состав при отсутствии старших.",
          "Аспирант: стажёр, занимающийся сбором информации и первичной документацией под контролем старших сотрудников.",
        ],
      },
      {
        category: "СХЕМА ПОДЧИНЕНИЯ // РЕЕСТР",
        filterGroup: "СТРУКТУРА",
        visual: "hierarchy-tree",
        heading: "Общая блок-схема иерархии и паспорт Кодекса",
        body: "Визуальная структура взаимодействия отделов NET, WARD и SIGHT, а также сведения о составителях свода правил Сектора 8.",
        points: [
          "Дата формирования документа: 16.07.2024.",
          "Авторы-составители: Чарли «Проницатель» Бойд, Ветал «Кастрюля» Пэйн.",
          "Редакционная группа: Гена «Бороф» Сольный, Arian Dorrel (Мята), Владислав «Метал» Вайняк.",
        ],
      },
    ],
    command: "open ./codex/accessor-manual --full",
  },
  {
    label: "Бронескелеты",
    index: "03",
    title: "Бронескелеты Аксессоров",
    intro:
      "Обширное описание устройства, защитных контуров и функционала стандартного снаряжения Аксессора",
    layout: "specs",
    entries: [
      {
        category: "ОБОЛОЧКА И ГЕРМЕТИЗАЦИЯ",
        heading: "Бронескелет «Разведчик» — Базовый контур",
        body: "Костюм представляет собой полностью герметичную защитную оболочку, изолирующую оператора от агрессивной внешней среды и боевых поражающих факторов при работе в зонах повышенной опасности.",
        points: [
          "Баллистическая стойкость: оболочка способна выдерживать попадания пуль малого калибра без нарушения целостности и разгерметизации костюма.",
          "Химическая и биологическая защита: обеспечивает базовую защиту от химического оружия, биологических угроз и радиоактивного фона.",
          "Адаптивная система дыхания: костюм подключен к опциональной замкнутой системе дыхания и автоматически меняет режим фильтрации воздуха в зависимости от состава окружающей атмосферы.",
        ],
      },
      {
        category: "КОНСТРУКТИВНАЯ ЗАЩИТА",
        heading: "Внешние защитные пластины",
        body: "Каркас костюма усилен выступающими металлическими бронепластинами, распределенными по ключевым зонам корпуса и конечностей.",
        points: [
          "Двойное назначение: пластины принимают на себя основной механический удар, защищая не только тело оператора, но и критически важные электронные узлы бронескелета.",
        ],
      },
      {
        category: "ЭНЕРГЕТИЧЕСКИЙ КОНТУР",
        heading: "Пластичные кристаллические батареи",
        body: "Весь функционал бронескелета запитан от пластичных модульных батарей, синтезированных по технологиям «Аксессоров». Они представляют собой гибкие панели со сжиженными энергетическими кристаллами, распределенные слоями по корпусу и конечностям.",
        points: [
          "Защита от пробития и детонации: энергоэлементы покрыты специальной реагентной смесью. При повреждении панели и контакте с составом сжиженные кристаллы мгновенно переходят обратно в непроводящую кристаллическую форму.",
          "Живучесть под огнем: при таком срабатывании часть емкости неизбежно теряется, однако поврежденная батарея не выходит из строя полностью и продолжает питать системы костюма.",
        ],
      },
      {
        category: "АВТОНОМНОЕ ОБЕСПЕЧЕНИЕ",
        heading: "Внутренний абсорбер и внешняя мембрана",
        body: "Для длительных автономных вылазок в изолированных секторах каждый бронескелет оснащается системой рециркуляции и сбора ресурсов из окружающей среды.",
        points: [
          "Внутренний абсорбер: активно перерабатывает биологические отходы жизнедеятельности оператора внутри замкнутого контура.",
          "Внешняя абсорбирующая мембрана: покрывает всю поверхность оболочки костюма и непрерывно изымает прямо из воздуха химические элементы, необходимые для поддержания работы систем.",
        ],
      },
      {
        category: "МОБИЛЬНОСТЬ И МАНЕВРЕННОСТЬ",
        heading: "Прыжковый модуль",
        body: "Система повышенной мобильности построена на распределенных толкателях сжатого газа, размещенных на спине и ногах и синхронизированных через процессор координирования.",
        points: [
          "Параметры прыжка: позволяет оператору преодолевать дистанцию свыше 3 метров за один рывок. Доступно совершение 2 вертикальных и горизонтальных прыжков подряд при наличии твердой точки опоры для первого толчка.",
          "Восполнение запасов: сжатый газ для толкателей неизбирательно забирается и компрессируется прямо из окружающей атмосферы.",
        ],
      },
      {
        category: "МЕДИЦИНСКИЙ КОНТУР",
        heading: "Система жизнеобеспечения (СЖО)",
        body: "Комплекс экстренной стабилизации организма, предотвращающий потерю сознания, болевой шок и другие критические состояния, способные вывести бойца из строя. Полевая практика показывает, что СЖО повышает выживаемость операторов более чем в 2 раза. Устройство самой системы: [ДАННЫЕ ЗАСЕКРЕЧЕНЫ].",
        points: [
          "Поддержка в бою: костюм своевременно купирует шоковые реакции, позволяя оператору оставаться в сознании и продержаться в критической ситуации значительно дольше обычного человека.",
          "Критическое ограничение: система не способна лечить переломы, вывихи, огнестрельные ранения, сильные кровотечения, а также внутренние химические, радиоактивные или биологические заражения.",
          "Аварийный протокол: при повреждении герметизации оболочки или сбое СЖО оператор обязан немедленно покинуть зараженную область и вернуть бронескелет на техобслуживание.",
        ],
      },
      {
        category: "ЗАЩИТА ГОЛОВЫ И ОПТИКА",
        heading: "Персональный шлем V2MA (Version 2 Model Atom)",
        body: "Штатный полностью герметичный шлем бронескелета «Аксессоров», обеспечивающий защиту оператора в зонах повышенной химической опасности и тактическую координацию в полевых условиях.",
        points: [
          "Конструктивная броня: корпус усилен множеством металлических пластин, прикрывающих как голову владельца, так и встроенную электронику шлема.",
          "Системы жизнеобеспечения: оборудован встроенной фильтрацией воздуха и опциональной замкнутой системой дыхания.",
          "Тактическая оптика: оснащен прибором ночного видения (ПНВ) и дисплеем дополненной реальности для координации отрядов и визуализации схем и планов.",
        ],
      },
      {
        category: "МОДИФИЦИРОВАННАЯ ЗАЩИТА ГОЛОВЫ",
        heading: "Персональный шлем V3MA (Version 3 Model Atom)",
        body: "Усовершенствованная модификация шлема V2MA, разработанная для работы в зонах чрезвычайной биологической и химической опасности.",
        points: [
          "Усиленная фильтрация: включает доработанную систему очистки воздуха, превосходящую базовую модель V2MA.",
          "Химическая и физическая стойкость: обладает повышенной защитой от коррозии, агрессивных химических веществ и воздействия тяжелых металлов.",
          "Полная герметичность: сохраняет изолирующий контур базовой версии, позволяя безопасно находиться в очагах экстремального заражения.",
        ],
      },
    ],
    command: "open ./resources/suit",
  },
  {
    label: "Вооружение",
    index: "04",
    title: "Вооружение Аксессоров",
    intro: "Техническая сводка, боеприпасы и тактическое применение штатного арсенала Сектора 8",
    layout: "specs",
    entries: [
      {
        category: "ЭНЕРГЕТИЧЕСКОЕ ВООРУЖЕНИЕ // БЛИЖНИЙ БОЙ",
        heading: "Плазма-винтовка",
        body: "Один из самых дорогостоящих образцов вооружения разведывательной ячейки «Атомов» в City 8, оптимизированный для огневого контакта на ближних дистанциях. Оружие поражает цель раскалённым сгустком ионизированной материи с колоссальной тепловой отдачей.",
        points: [
          "Боепитание: использует в качестве боеприпасов сжиженные энергетические кристаллы. Состав расходуется непосредственно как рабочее тело для генерации плазмы и питания магнитного контура, что обуславливает высокую стоимость каждого выстрела.",
          "Принцип действия и магнитный контур: в камере излучателя сжиженный состав преобразуется в сверхгорячий сгусток плазмы, который удерживается и разгоняется по стволу электромагнитным полем без касания стенок. При выстреле и прохождении через стабилизирующие катушки на выходе сгусток дестабилизируется, преобразуя свою энергию в концентрированное тепло и выбрасывая заряд в сторону противника.",
          "Баллистика и ограничения: плазменный заряд обладает массой и относительно невысокой начальной скоростью полёта. На средней и дальней дистанции сгусток быстро теряет стабильность, остывает и рассеивается в атмосфере, поэтому оружие применяется исключительно в ближнем бою.",
        ],
      },
      {
        category: "ШТУРМОВОЕ ВООРУЖЕНИЕ // ЗАТЯЖНОЙ БОЙ",
        heading: "Штурмовая винтовка AR4",
        body: "Основное энергетическое оружие оперативников Сектора 8, спроектированное для ведения интенсивного огня на средних и дальних дистанциях без потери мобильности бойца. В отличие от плазменных излучателей, винтовка поражает цель высокоэнергетическим импульсным лазерным лучом.",
        points: [
          "Боепитание: работает от сменных модульных энергоячеек со сжиженными энергетическими кристаллами. Батарея не расходуется как физический снаряд, а отдаёт электрический заряд на внутренний накопительный конденсатор, обеспечивающий питание излучателей.",
          "Многокристальный массив (конвергенция): в оптическом блоке размещено несколько фокусирующих кристаллов в жестком термостойком каркасе. Ни один одиночный кристалл не способен выдержать пиковую лучевую и тепловую нагрузку, поэтому система генерирует серию отдельных пучков, которые сводятся (конвергируются) через систему зеркал и линз в единый боевой луч.",
          "Импульсный режим и спектр (600–1000 нм): излучение подаётся сверхкороткими высокочастотными импульсами, что позволяет кратно повысить пиковую мощность выстрела. Сдвиг рабочего диапазона в нижний спектр (от 1000 нм к 600 нм) снижает рассеивание и расхождение луча в атмосфере, сохраняя высокую плотность энергии на дистанции.",
          "Эргономика и эксплуатация: отсутствие классической механической отдачи и малый вес кристаллических энергоячеек позволяют вести прицельный огонь в движении. При затяжном огне без пауз на охлаждение возможен перегрев и расфокусировка массива кристаллов.",
        ],
      },
      {
        category: "ТЯЖЕЛОЕ ВООРУЖЕНИЕ // БРОНЕБОЙНОЕ",
        heading: "Рельсотрон (Railgun)",
        body: "Электромагнитный ускоритель масс, применяемый для гарантированного поражения и пробития тяжелобронированных целей. Оружие наносит ущерб за счёт колоссальной кинетической энергии снаряда, разогнанного до гиперзвуковых скоростей без использования пороховых зарядов.",
        points: [
          "Принцип разгона и цикл выстрела: при нажатии на спуск конденсаторы накапливают критический электрозаряд (задержка перед самим выстрелом), после чего происходит мгновенный импульсный сброс энергии на две параллельные направляющие (рельсы). Замкнувший цепь снаряд выталкивается электромагнитным полем (силой Лоренца) на гиперскорости; принудительной блокировки между выстрелами нет — следующий цикл можно запускать сразу.",
          "Утилитарный боеприпас: способен вести огонь широким ассортиментом любого токопроводящего мусора (обрезки арматуры, металлический лом, крепежи) — для выстрела достаточно, чтобы снаряд замкнул контакт между направляющими.",
          "Износ и обслуживание: сверхвысокие токи при выстреле вызывают быструю электродуговую эрозию (выгорание) ствола, поэтому направляющие рельсы выполнены в виде быстросъёмных сменных планок для оперативной замены.",
          "Габариты и маневренность: открытая каркасная компоновка из облегчённых сплавов снижает общую массу установки, позволяя оператору в бронескелете выполнять быстрые тактические маневры.",
        ],
      },
    ],
    command: "open ./resources/arsenal",
  },
  {
    label: "Mi-tech",
    index: "05",
    title: "Проект: Mi-tech",
    intro:
      "Конфиденциальная разработка тех. отдела «Проницатель» для компенсации недостатков бронескелетов Аксессоров С-8 [Статус: Завершен]",
    layout: "specs",
    entries: [
      {
        category: "ОБЩАЯ КОНСТРУКЦИЯ // КУСТАРНЫЙ ПРОТОТИП",
        heading: "Экспериментальный экзоскелет C-8",
        body: "Внешний металлический каркас, спроектированный с учётом особенностей бронескелетов С/М (City 8) для возможности воссоздания в кустарных условиях без продвинутых навыков инженерии. Плотно прилегает к основному бронескелету, повторяя контуры тела и обхватывая конечности.",
        points: [
          "Материалы каркаса: основа выполнена из высокопрочного алюминия и железоуглеродного сплава, а 16% конструкции составляет пластмасса, придающая каркасу легкость и гибкость.",
          "Ограничения и износ: в угоду простоте сборки в полевых условиях использованы дешевые материалы — экзоскелет быстро изнашивается и требует полной замены деталей.",
          "Силовые показатели: конструкция не дает прироста физической силы, а напротив, расходует ресурс в основном на компенсацию собственного веса.",
        ],
      },
      {
        category: "КИНЕМАТИКА И ВЗЛОМ // КОНЕЧНОСТИ",
        heading: "Техническая часть: Ноги и Руки Mi-tech",
        body: "Модули конечностей работают в связке на базе энергоячеек со сжиженными энергетическими кристаллами и оснащены распределенной сетью датчиков перегрузки.",
        points: [
          "Ноги Mi-tech: система постоянно активных сервоприводов и сервомоторов в сочленениях предотвращает переломы костей и разрыв мягких тканей, искусственно затрудняя вертикальную подвижность при резком столкновении с внешним каркасом.",
          "Руки Mi-tech (компенсация): имеют схожую начинку с приводами ног, но служат исключительно для разгрузки и компенсации собственного веса модулей.",
          "Обход систем Альянса: в ручной модуль интегрировано устройство, подавляющее скриптовые блокировки защитных систем Альянса направленным электромагнитным импульсом (требует локальной настройки под каждый конкретный объект).",
        ],
      },
      {
        category: "РЕАНИМАЦИОННЫЙ КОНТУР // СПИННОЙ МОДУЛЬ",
        heading: "Модуль «Феникс»: Mi-tech",
        body: "Спинной блок, подключаемый напрямую через костюм к телу оператора. Включает резервуары с адреналином и гемостатом, внутреннее компрессионное устройство для грудной клетки, стягивающий бандаж и датчик пульса.",
        points: [
          "Алгоритм спасения: при фиксации критически слабого или неровного пульса запускает непрямой массаж сердца, вводит адреналин (восстанавливает ритм и глушит боль) и гемостат (останавливает кровотечение), выводя бойца из недееспособного состояния.",
          "Временной лимит: автономная работа реанимационного цикла составляет около 2–3 часов — за это время оператора необходимо срочно доставить к квалифицированным медикам бункера.",
          "Живучесть энергоячейки: питается от батареи со сжиженными энергокристаллами; при пробитии защитная смесь переводит жидкость в непроводящую кристаллическую форму, сохраняя работоспособность ячейки ценой потери части заряда.",
        ],
      },
    ],
    command: "open ./projects/mi-tech --auth",
  },
  {
    label: "Телепорт МК-II",
    index: "06",
    title: "Телепортационная Станция МК-II",
    intro:
      "Техническое наставление инженерного корпуса А.Т.О.М по эксплуатации, физике работы и обслуживанию установки",
    layout: "specs",
    entries: [
      {
        category: "РАЗДЕЛ I // ТЕХНИКА БЕЗОПАСНОСТИ",
        heading: "Обязательный допуск и правила эксплуатации",
        body: "Памятка для младшего технического персонала при работе на площадке телепортации.",
        points: [
          "Предпусковой осмотр: перед подачей нагрузки визуально проверить целостность контуров и дважды сверить координаты точки «Б».",
          "Тепловой и временной интервал: минимальная пауза между циклами открытия портала — 60 секунд (предотвращает перегрузку каскадов).",
          "Пропускной режим: вход в разлом строго по одному человеку. Скученность и давка в зоне платформы категорически запрещены.",
          "Субординация и аварии: любое вмешательство в аппаратную часть — только по рапорту командованию АТОМ. При малейшем сбое немедленно обесточить установку.",
        ],
      },
      {
        category: "РАЗДЕЛ II // ФИЗИКА ПРОЦЕССА",
        heading: "Принцип работы (Базовая теория МК-II)",
        body: "В отличие от ранних образцов, МК-II работает без фокусирующего кристалла. Геотермальный плазменный реактор нагнетает энергию через распределитель и стабилизаторы напряжения (линейные LDO и импульсные DC-DC) на передатчики, которые сжимают импульс в одной точке и выворачивают пространство наизнанку.",
        points: [
          "Двухэтапный мост через мир Зен: прямой пробой до точки «Б» создает критическое давление на контуры. Поэтому канал сначала прокладывается в прилегающий мир Зен (у него ниже пространственное сопротивление), а оттуда — на выход. Затем буфер рассеивается, и тоннели срастаются.",
          "Физиология перехода: входная воронка (нуль потенциала) выгибает пространство и втягивает любую постороннюю материю рядом. Легкая отдача и дезориентация на выходе — нормальная реакция от мгновенного возврата клеток тела в исходное состояние.",
        ],
      },
      {
        category: "РАЗДЕЛ III // РЕГЛАМЕНТ ТО И РЕМОНТА",
        heading: "Алгоритм диагностики и замены узлов",
        body: "Все ремонтные работы проводятся строго с санкции руководства АТОМ. Нарушение последовательности шагов смертельно опасно.",
        points: [
          "Шаг 1 — Снятие высокого напряжения: перед вскрытием платформы полностью отключить питание от геотермального реактора. Даже в режиме ожидания на крышке платформы держится потенциал не менее 600 V.",
          "Шаг 2 — Запрет прямого контакта: после обесточивания категорически запрещено гнуть, сдвигать или касаться голыми руками передатчика и распределителя — это сбивает фазировку моста и ведет к детонации темной энергии.",
          "Шаг 3 — Холостой прогон: после сборки проверить телеметрию на терминале и выполнить холостой пуск (активация контуров без генерации точки «Б» и открытия разлома).",
        ],
      },
      {
        category: "РАЗДЕЛ IV // АППАРАТНАЯ АРХИТЕКТУРА",
        heading: "Устройство и назначение ключевых узлов",
        body: "Четыре взаимосвязанных модуля, обеспечивающих генерацию и удержание червоточины.",
        points: [
          "Телепортационная станция: сердцевина-распределитель подает стартовый импульс, а 3 передатчика через конденсаторы сглаживают плазму для стабильного удержания разлома. Корпус экранирует внешнее магнитное поле и запирает внутреннее.",
          "Терминал ввода: задает координаты точек «А» и «Б» (вручную или по маяку-локатору) и таймер удержания канала — не более 30 секунд на цикл.",
          "Резервный контур пуска: при отказе терминала ввода аварийную эвакуацию можно запустить напрямую через терминал геотермального реактора.",
          "Сервера поддержки: балансируют нагрузку по всем узлам в нештатных ситуациях (защита от перегорания) и автоматически принимают телеметрию от полевых локаторов.",
        ],
      },
    ],
    command: "open ./project/ZenTransgrisMK2-manual",
  },
];

export default function App() {

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState("ВСЕ");
  const [sectionAnimKey, setSectionAnimKey] = useState(0);
  const [filterAnimKey, setFilterAnimKey] = useState(0);
  const activeSection = sections[activeIndex];

  function selectSection(index: number) {
    setActiveIndex(index);
    setActiveFilter("ВСЕ");
    setSectionAnimKey((key) => key + 1);
    setFilterAnimKey((key) => key + 1);
  }

  function selectFilter(filter: string) {
    if (filter === activeFilter) return;
    setActiveFilter(filter);
    setFilterAnimKey((key) => key + 1);
  }

  const visibleEntries =
    activeSection.filters && activeFilter !== "ВСЕ"
      ? activeSection.entries.filter((entry) => entry.filterGroup === activeFilter)
      : activeSection.entries;

  return (
    <main className="terminal-shell">

      <style>{`
        @media screen and (max-width: 768px) {
          .terminal-shell {
            padding: 0 !important;
            display: block !important;
          }
          .terminal {
            width: 100% !important;
            max-width: 100% !important;
            border-left: 0 !important;
            border-right: 0 !important;
          }
          .terminal-body {
            display: flex !important;
            flex-direction: column !important;
            min-height: auto !important;
          }
          .section-nav {
            width: 100% !important;
            padding: 12px !important;
            border-right: 0 !important;
            border-bottom: 1px solid rgba(88, 255, 101, 0.28) !important;
          }
          .section-nav [role="tablist"] {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 6px !important;
          }
          .nav-label, .nav-readout {
            display: none !important;
          }
          .nav-button {
            padding: 8px 10px !important;
            font-size: 11px !important;
          }
          .content-panel {
            width: 100% !important;
            padding: 20px 14px 32px !important;
          }
          .content-panel h1 {
            font-size: 24px !important;
            line-height: 1.15 !important;
          }
          .atom-emblem-box {
            flex-direction: column !important;
            text-align: center !important;
          }
          .specs-scroll {
            max-height: none !important;
            overflow-y: visible !important;
            padding-right: 0 !important;
          }
          .hud-svg-wrap {
            width: 100% !important;
            max-width: 340px !important;
          }
          .hud-svg-wrap svg {
            width: 100% !important;
            height: auto !important;
          }
          .spec-card,
          .spec-card .reveal,
          .spec-card .symbol-glitch {
            opacity: 1 !important;
            animation: none !important;
            transform: none !important;
            filter: none !important;
            clip-path: none !important;
          }
        }
      `}</style>


      
      <div className="ambient-grid" aria-hidden="true" />

      <section className="terminal" aria-label="Interactive system index">
        <header className="terminal-header">
          <div className="terminal-mark" aria-hidden="true">
            <span />
            <span />
          </div>
          <p>С-8 / 2026</p>
          <p className="status">
            <span className="status-light" aria-hidden="true" />
            SYSTEM ONLINE
          </p>
        </header>

        <div className="terminal-body">
          <nav className="section-nav pt-[31px]" aria-label="Content sections">
            <p className="nav-label pb-[1px]">Директория</p>
            <div role="tablist" aria-orientation="vertical">
              {sections.map((section, index) => (
                <button
                  key={section.label}
                  id={`tab-${section.label.toLowerCase()}`}
                  className={index === activeIndex ? "nav-button is-active" : "nav-button"}
                  type="button"
                  role="tab"
                  aria-selected={index === activeIndex}
                  aria-controls="section-panel"
                  tabIndex={index === activeIndex ? 0 : -1}
                  onClick={() => selectSection(index)}
                >
                  <span>{section.label}</span>
                  <span className="nav-index">{section.index}</span>
                </button>
              ))}
            </div>
            <div className="nav-readout" aria-hidden="true">
              <span>RAM</span>
              <span>64%</span>
              <div>
                <i />
              </div>
            </div>
          </nav>

          <article
            key={sectionAnimKey}
            id="section-panel"
            className="content-panel"
            role="tabpanel"
            aria-labelledby={`tab-${activeSection.label.toLowerCase()}`}
          >
            <div className="panel-meta reveal">
              <span className="symbol-glitch">[{activeSection.index}]</span>
              <span className="symbol-glitch">ACTIVE MODULE</span>
            </div>

            <h1 className="reveal reveal-title symbol-glitch" style={{ display: "block" }}>
              {activeSection.title}
            </h1>
            <p
              className="intro reveal symbol-glitch pb-[0px]"
              style={{ display: "block", marginTop: "12px" }}
            >
              {activeSection.intro}
            </p>

            {activeSection.filters && (
              <div
                className="reveal"
                role="group"
                aria-label="Фильтр разделов"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginTop: "18px",
                }}
              >
                {activeSection.filters.map((filter, fIndex) => {
                  const isSelected = activeFilter === filter;
                  const filterOrder = {
                    "--order": fIndex + 2,
                    "--symbol-order": fIndex + 2,
                  } as React.CSSProperties;
                  return (
                    <button
                      key={filter}
                      type="button"
                      className="symbol-glitch"
                      onClick={() => selectFilter(filter)}
                      style={{
                        ...filterOrder,
                        padding: "5px 10px",
                        fontSize: "11px",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        cursor: "pointer",
                        border: isSelected
                          ? "1px solid #9ef0a8"
                          : "1px solid rgba(158, 240, 168, 0.22)",
                        backgroundColor: isSelected
                          ? "rgba(158, 240, 168, 0.16)"
                          : "rgba(158, 240, 168, 0.03)",
                        color: isSelected ? "#e6ffe9" : "rgba(158, 240, 168, 0.72)",
                        transition: "all 0.15s ease",
                      }}
                    >
                      {isSelected ? `› ${filter}` : filter}
                    </button>
                  );
                })}
              </div>
            )}

            {activeSection.layout === "specs" ? (
              <div
                key={filterAnimKey}
                className="reveal specs-scroll"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "18px",
                  marginTop: activeSection.filters ? "16px" : "24px",
                  maxHeight: activeSection.filters ? "49vh" : "54vh",
                  overflowY: "auto",
                  paddingRight: "12px",
                }}
              >
                {visibleEntries.map((entry, index) => {
                  const orderStyle = {
                    "--order": index + 1,
                    "--symbol-order": index + 1,
                  } as React.CSSProperties;

                  return (
                    <section
                      className="reveal spec-card"
                      key={entry.heading}
                      style={{
                        ...orderStyle,
                        border: "1px solid rgba(158, 240, 168, 0.18)",
                        borderLeft: "3px solid #9ef0a8",
                        backgroundColor: "rgba(158, 240, 168, 0.03)",
                        padding: "16px 20px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                          marginBottom: "6px",
                          fontSize: "11px",
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                        }}
                      >
                        <span className="symbol-glitch" style={{ ...orderStyle, opacity: 0.5 }}>
                          {index + 1 < 10 ? `0${index + 1}` : index + 1}
                        </span>
                        {entry.category && (
                          <span
                            className="symbol-glitch"
                            style={{ ...orderStyle, color: "#9ef0a8" }}
                          >
                            // {entry.category}
                          </span>
                        )}
                      </div>

                      <h2
                        className="symbol-glitch"
                        style={{
                          ...orderStyle,
                          fontSize: "17px",
                          fontWeight: 600,
                          color: "#e6ffe9",
                          marginBottom: "8px",
                        }}
                      >
                        {entry.heading}
                      </h2>

                      {entry.visual === "atom-emblem" && <AtomEmblem orderStyle={orderStyle} />}
                      {entry.visual === "hierarchy-tree" && <HierarchyTree orderStyle={orderStyle} />}
                      {activeSection.index === "03" && index === 0 && <ExosuitHudGraphic orderStyle={orderStyle} />}
                      {activeSection.index === "04" && <WeaponHudGraphic weaponIndex={index} orderStyle={orderStyle} />}
                      {activeSection.index === "05" && index === 0 && <MitechHudGraphic orderStyle={orderStyle} />}
                      {activeSection.index === "06" && index === 1 && <TeleportHudGraphic variant="station" orderStyle={orderStyle} />}
                      {activeSection.index === "06" && index === 3 && <TeleportHudGraphic variant="architecture" orderStyle={orderStyle} />}


                      <p
                        className="symbol-glitch"
                        style={{
                          ...orderStyle,
                          fontSize: "13.5px",
                          lineHeight: "1.6",
                          color: "rgba(255, 255, 255, 0.85)",
                          marginBottom: entry.points ? "12px" : "0",
                        }}
                      >
                        {entry.body}
                      </p>

                      {entry.points && (
                        <ul
                          style={{
                            listStyle: "none",
                            padding: 0,
                            margin: 0,
                            display: "flex",
                            flexDirection: "column",
                            gap: "8px",
                            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                            paddingTop: "10px",
                          }}
                        >
                          {entry.points.map((point) => {
                            const [label, ...rest] = point.split(":");
                            return (
                              <li
                                className="symbol-glitch"
                                key={point}
                                style={{
                                  ...orderStyle,
                                  fontSize: "13px",
                                  lineHeight: "1.55",
                                  paddingLeft: "16px",
                                  position: "relative",
                                  color: "rgba(255, 255, 255, 0.78)",
                                }}
                              >
                                <span
                                  style={{
                                    position: "absolute",
                                    left: 0,
                                    color: "#9ef0a8",
                                  }}
                                >
                                  ›
                                </span>
                                {rest.length > 0 ? (
                                  <>
                                    <strong style={{ color: "#9ef0a8", fontWeight: 500 }}>
                                      {label}:
                                    </strong>
                                    {rest.join(":")}
                                  </>
                                ) : (
                                  point
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </section>
                  );
                })}
              </div>
            ) : (
              <div key={filterAnimKey} className="entry-list">
                {visibleEntries.map((entry, index) => (
                  <section
                    className="entry reveal"
                    key={entry.heading}
                    style={{ "--order": index + 1 } as React.CSSProperties}
                  >
                    <div className="entry-heading">
                      <span
                        className="symbol-glitch"
                        style={{ "--symbol-order": index + 1 } as React.CSSProperties}
                      >
                        0{index + 1}
                      </span>
                      <h2
                        className="symbol-glitch"
                        style={{ "--symbol-order": index + 1 } as React.CSSProperties}
                      >
                        {entry.heading}
                      </h2>
                    </div>
                    <p
                      className="symbol-glitch"
                      style={{ "--symbol-order": index + 1 } as React.CSSProperties}
                    >
                      {entry.body}
                    </p>
                  </section>
                ))}
              </div>
            )}

            <div className="command-line reveal">
              <span className="symbol-glitch" aria-hidden="true">
                &gt;
              </span>
              <code className="symbol-glitch">{activeSection.command}</code>
              <span className="cursor symbol-glitch" aria-hidden="true" />
            </div>
          </article>
        </div>

        <footer className="terminal-footer">
          <span>SESSION 7F3A</span>
          <span>INTERACTIVE INDEX</span>
          <span>READY</span>
        </footer>
      </section>
    </main>
  );
}
