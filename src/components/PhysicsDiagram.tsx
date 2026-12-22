import React from 'react';

interface PhysicsDiagramProps {
  ticketId: number;
}

const ArrowDefs: React.FC = () => (
  <defs>
    <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb" />
    </marker>
    <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
    </marker>
    <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
    </marker>
    <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
    </marker>
    <marker id="arr-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>
);

export const PhysicsDiagram: React.FC<PhysicsDiagramProps> = ({ ticketId }) => {
  return (
    <div className="w-full rounded-xl border border-line bg-subtle/60 p-4 flex items-center justify-center">
      <svg
        viewBox="0 0 360 175"
        className="w-full max-w-[420px] h-auto text-ink select-none"
        role="img"
        aria-label={`Схема к билету №${ticketId}`}
      >
        <ArrowDefs />
        {ticketId === 1 && (
          <>
            <path d="M 48 122 C 95 25, 195 160, 260 45 C 280 18, 305 32, 315 58" fill="none" stroke="#d97706" strokeWidth="2.5" strokeDasharray="6 4" />
            <line x1="48" y1="122" x2="309" y2="60" stroke="#2563eb" strokeWidth="2.8" markerEnd="url(#arr-blue)" />
            <circle cx="48" cy="122" r="5" fill="currentColor" />
            <circle cx="315" cy="58" r="5" fill="currentColor" />
            <text x="34" y="143" fontSize="13" fontWeight="700" fill="currentColor">A (старт)</text>
            <text x="275" y="45" fontSize="13" fontWeight="700" fill="currentColor">B (финиш)</text>
            <text x="108" y="48" fontSize="12" fontWeight="600" fill="#d97706">траектория (путь l)</text>
            <text x="165" y="114" fontSize="12" fontWeight="700" fill="#2563eb">перемещение s⃗</text>
            <text x="180" y="158" fontSize="12" textAnchor="middle" fill="currentColor" opacity="0.7">|s⃗| ≤ l (прямая всегда короче кривой)</text>
          </>
        )}

        {ticketId === 2 && (
          <>
            {/* v(t) graph */}
            <line x1="32" y1="138" x2="170" y2="138" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <line x1="32" y1="138" x2="32" y2="24" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <polygon points="32,102 145,42 145,138 32,138" fill="#2563eb" opacity="0.12" />
            <line x1="32" y1="102" x2="145" y2="42" stroke="#2563eb" strokeWidth="2.8" />
            <text x="18" y="34" fontSize="12" fontWeight="700" fill="currentColor">v</text>
            <text x="166" y="152" fontSize="12" fontWeight="700" fill="currentColor">t</text>
            <text x="14" y="106" fontSize="11" fill="currentColor">v₀</text>
            <text x="86" y="118" fontSize="11" fontWeight="600" fill="#2563eb" textAnchor="middle">площадь = s</text>
            <text x="98" y="160" fontSize="11" textAnchor="middle" fill="currentColor" opacity="0.7">разгон: a &gt; 0</text>
            {/* a(t) graph */}
            <line x1="205" y1="138" x2="340" y2="138" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <line x1="205" y1="138" x2="205" y2="24" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <line x1="205" y1="68" x2="320" y2="68" stroke="#d97706" strokeWidth="2.8" />
            <text x="191" y="34" fontSize="12" fontWeight="700" fill="currentColor">a</text>
            <text x="336" y="152" fontSize="12" fontWeight="700" fill="currentColor">t</text>
            <text x="262" y="58" fontSize="11" fontWeight="600" fill="#d97706" textAnchor="middle">a = const</text>
            <text x="272" y="160" fontSize="11" textAnchor="middle" fill="currentColor" opacity="0.7">падение: a = g ≈ 9,8</text>
          </>
        )}

        {ticketId === 3 && (
          <>
            <circle cx="115" cy="82" r="28" fill="#2563eb" opacity="0.16" stroke="#2563eb" strokeWidth="2" />
            <circle cx="245" cy="82" r="28" fill="#dc2626" opacity="0.16" stroke="#dc2626" strokeWidth="2" />
            <text x="115" y="87" fontSize="13" fontWeight="700" textAnchor="middle" fill="currentColor">Тело 1</text>
            <text x="245" y="87" fontSize="13" fontWeight="700" textAnchor="middle" fill="currentColor">Тело 2</text>
            <line x1="87" y1="82" x2="28" y2="82" stroke="#dc2626" strokeWidth="3" markerEnd="url(#arr-red)" />
            <line x1="273" y1="82" x2="332" y2="82" stroke="#2563eb" strokeWidth="3" markerEnd="url(#arr-blue)" />
            <text x="54" y="68" fontSize="12" fontWeight="700" textAnchor="middle" fill="#dc2626">F⃗₂₁</text>
            <text x="304" y="68" fontSize="12" fontWeight="700" textAnchor="middle" fill="#2563eb">F⃗₁₂</text>
            <text x="180" y="34" fontSize="13" fontWeight="700" textAnchor="middle" fill="currentColor">F⃗₁₂ = −F⃗₂₁</text>
            <text x="180" y="142" fontSize="11.5" textAnchor="middle" fill="currentColor" opacity="0.78">Силы приложены к РАЗНЫМ телам →</text>
            <text x="180" y="158" fontSize="11.5" textAnchor="middle" fill="currentColor" opacity="0.78">не уравновешивают друг друга!</text>
          </>
        )}

        {ticketId === 4 && (
          <>
            <line x1="30" y1="122" x2="330" y2="122" stroke="currentColor" strokeWidth="2" />
            <rect x="135" y="68" width="90" height="54" rx="4" fill="#2563eb" opacity="0.14" stroke="#2563eb" strokeWidth="2" />
            <text x="180" y="99" fontSize="13" fontWeight="700" textAnchor="middle" fill="currentColor">m</text>
            {/* Forces */}
            <line x1="180" y1="95" x2="180" y2="160" stroke="#dc2626" strokeWidth="2.6" markerEnd="url(#arr-red)" />
            <text x="192" y="154" fontSize="11.5" fontWeight="700" fill="#dc2626">mg</text>
            <line x1="180" y1="68" x2="180" y2="18" stroke="#0d9488" strokeWidth="2.6" markerEnd="url(#arr-green)" />
            <text x="192" y="26" fontSize="11.5" fontWeight="700" fill="#0d9488">N (реакция)</text>
            <line x1="225" y1="95" x2="298" y2="95" stroke="#2563eb" strokeWidth="2.6" markerEnd="url(#arr-blue)" />
            <text x="275" y="84" fontSize="11.5" fontWeight="700" fill="#2563eb">F_тяги</text>
            <line x1="135" y1="118" x2="64" y2="118" stroke="#d97706" strokeWidth="2.6" markerEnd="url(#arr-amber)" />
            <text x="72" y="106" fontSize="11.5" fontWeight="700" fill="#d97706">F_тр = μN</text>
            {/* Weight P on surface */}
            <line x1="145" y1="123" x2="145" y2="159" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" markerEnd="url(#arr-ink)" />
            <text x="92" y="154" fontSize="11" fill="currentColor" opacity="0.8">P (на опору!)</text>
          </>
        )}

        {ticketId === 5 && (
          <>
            <line x1="24" y1="126" x2="205" y2="126" stroke="currentColor" strokeWidth="1.8" />
            <rect x="44" y="82" width="54" height="44" rx="4" fill="#2563eb" opacity="0.14" stroke="#2563eb" strokeWidth="2" />
            <line x1="98" y1="96" x2="168" y2="54" stroke="#dc2626" strokeWidth="2.6" markerEnd="url(#arr-red)" />
            <line x1="98" y1="96" x2="180" y2="96" stroke="#0d9488" strokeWidth="2.4" markerEnd="url(#arr-green)" />
            <path d="M 128 96 A 30 30 0 0 0 123 80" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <text x="134" y="89" fontSize="12" fontWeight="700" fill="currentColor">α</text>
            <text x="160" y="45" fontSize="12" fontWeight="700" fill="#dc2626">F⃗</text>
            <text x="184" y="100" fontSize="12" fontWeight="700" fill="#0d9488">s⃗</text>
            <text x="110" y="154" fontSize="12" fontWeight="600" textAnchor="middle" fill="currentColor">A = F·s·cos α</text>
            {/* Path independence */}
            <circle cx="242" cy="40" r="4" fill="currentColor" />
            <circle cx="315" cy="116" r="4" fill="currentColor" />
            <line x1="242" y1="40" x2="315" y2="116" stroke="#2563eb" strokeWidth="2" />
            <path d="M 242 40 Q 320 35 315 116" fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="4 3" />
            <text x="234" y="34" fontSize="11" fill="currentColor">h₁</text>
            <text x="322" y="122" fontSize="11" fill="currentColor">h₂</text>
            <text x="284" y="154" fontSize="11" fontWeight="600" textAnchor="middle" fill="#2563eb">A_тяж одинакова!</text>
          </>
        )}

        {ticketId === 6 && (
          <>
            <path d="M 180 22 L 105 92" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d="M 180 22 L 180 122" stroke="currentColor" strokeWidth="2" />
            <path d="M 180 22 L 255 92" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
            <path d="M 98 98 Q 180 155 262 98" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
            <circle cx="105" cy="94" r="14" fill="#d97706" opacity="0.22" stroke="#d97706" strokeWidth="2" />
            <circle cx="180" cy="126" r="15" fill="#0d9488" opacity="0.22" stroke="#0d9488" strokeWidth="2" />
            <circle cx="255" cy="94" r="14" fill="#d97706" opacity="0.22" stroke="#d97706" strokeWidth="2" />
            <text x="68" y="64" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#d97706">E_p = max</text>
            <text x="68" y="78" fontSize="11" textAnchor="middle" fill="currentColor">v = 0</text>
            <text x="292" y="64" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#d97706">E_p = max</text>
            <text x="292" y="78" fontSize="11" textAnchor="middle" fill="currentColor">v = 0</text>
            <text x="180" y="160" fontSize="12" fontWeight="700" textAnchor="middle" fill="#0d9488">E_k = max (v = √2gh) · E_k + E_p = const</text>
          </>
        )}

        {ticketId === 7 && (
          <>
            <rect x="60" y="24" width="240" height="122" rx="10" fill="none" stroke="currentColor" strokeWidth="1.6" opacity="0.5" />
            <polyline points="110,92 140,68 128,112 175,90 198,54 228,84 208,118 256,100" fill="none" stroke="#d97706" strokeWidth="2.2" />
            <circle cx="175" cy="90" r="13" fill="#2563eb" opacity="0.2" stroke="#2563eb" strokeWidth="2" />
            <circle cx="152" cy="78" r="3" fill="#dc2626" />
            <circle cx="195" cy="70" r="3" fill="#dc2626" />
            <circle cx="164" cy="112" r="3" fill="#dc2626" />
            <circle cx="204" cy="108" r="3" fill="#dc2626" />
            <circle cx="88" cy="54" r="3" fill="#dc2626" opacity="0.6" />
            <circle cx="272" cy="60" r="3" fill="#dc2626" opacity="0.6" />
            <circle cx="250" cy="128" r="3" fill="#dc2626" opacity="0.6" />
            <text x="180" y="164" fontSize="11.5" textAnchor="middle" fill="currentColor" opacity="0.8">Броуновское движение пылинки от ударов молекул</text>
          </>
        )}

        {ticketId === 8 && (
          <>
            {/* p(V) isotherm */}
            <line x1="20" y1="128" x2="112" y2="128" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <line x1="20" y1="128" x2="20" y2="28" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <path d="M 32 38 Q 48 100 104 114" fill="none" stroke="#dc2626" strokeWidth="2.6" />
            <text x="12" y="34" fontSize="11" fontWeight="700" fill="currentColor">p</text>
            <text x="108" y="142" fontSize="11" fontWeight="700" fill="currentColor">V</text>
            <text x="68" y="156" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#dc2626">T = const</text>
            {/* V(T) isobar */}
            <line x1="138" y1="128" x2="230" y2="128" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <line x1="138" y1="128" x2="138" y2="28" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <line x1="138" y1="128" x2="162" y2="104" stroke="#0d9488" strokeWidth="2.2" strokeDasharray="3 3" />
            <line x1="162" y1="104" x2="220" y2="46" stroke="#0d9488" strokeWidth="2.6" />
            <text x="128" y="34" fontSize="11" fontWeight="700" fill="currentColor">V</text>
            <text x="226" y="142" fontSize="11" fontWeight="700" fill="currentColor">T</text>
            <text x="184" y="156" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#0d9488">p = const</text>
            {/* p(T) isochore */}
            <line x1="256" y1="128" x2="348" y2="128" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <line x1="256" y1="128" x2="256" y2="28" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <line x1="256" y1="128" x2="280" y2="104" stroke="#2563eb" strokeWidth="2.2" strokeDasharray="3 3" />
            <line x1="280" y1="104" x2="338" y2="46" stroke="#2563eb" strokeWidth="2.6" />
            <text x="246" y="34" fontSize="11" fontWeight="700" fill="currentColor">p</text>
            <text x="344" y="142" fontSize="11" fontWeight="700" fill="currentColor">T</text>
            <text x="302" y="156" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#2563eb">V = const</text>
          </>
        )}

        {ticketId === 9 && (
          <>
            <line x1="65" y1="130" x2="310" y2="130" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arr-ink)" />
            <line x1="65" y1="130" x2="65" y2="22" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arr-ink)" />
            <rect x="115" y="60" width="135" height="70" fill="#d97706" opacity="0.18" stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 3" />
            <line x1="115" y1="60" x2="246" y2="60" stroke="#d97706" strokeWidth="3" markerEnd="url(#arr-amber)" />
            <text x="50" y="32" fontSize="12" fontWeight="700" fill="currentColor">p</text>
            <text x="306" y="146" fontSize="12" fontWeight="700" fill="currentColor">V</text>
            <text x="115" y="146" fontSize="11" textAnchor="middle" fill="currentColor">V₁</text>
            <text x="250" y="146" fontSize="11" textAnchor="middle" fill="currentColor">V₂</text>
            <text x="182" y="99" fontSize="12" fontWeight="700" textAnchor="middle" fill="#d97706">A = p·(V₂ − V₁)</text>
            <text x="182" y="164" fontSize="11" textAnchor="middle" fill="currentColor" opacity="0.75">Площадь под графиком = работа газа</text>
          </>
        )}

        {ticketId === 10 && (
          <>
            <line x1="58" y1="135" x2="310" y2="135" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arr-ink)" />
            <line x1="58" y1="135" x2="58" y2="20" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arr-ink)" />
            <path d="M 92 34 Q 140 82 280 96" fill="none" stroke="#2563eb" strokeWidth="2.6" />
            <path d="M 92 34 Q 130 105 268 124" fill="none" stroke="#dc2626" strokeWidth="2.6" />
            <circle cx="92" cy="34" r="4" fill="currentColor" />
            <text x="44" y="30" fontSize="12" fontWeight="700" fill="currentColor">p</text>
            <text x="308" y="150" fontSize="12" fontWeight="700" fill="currentColor">V</text>
            <text x="210" y="76" fontSize="11.5" fontWeight="700" fill="#2563eb">Изотерма (T = const)</text>
            <text x="200" y="122" fontSize="11.5" fontWeight="700" fill="#dc2626">Адиабата (Q = 0, круче!)</text>
            <text x="180" y="165" fontSize="11" textAnchor="middle" fill="currentColor" opacity="0.75">При расширении без тепла газ остывает</text>
          </>
        )}

        {ticketId === 11 && (
          <>
            <rect x="65" y="16" width="140" height="34" rx="7" fill="#dc2626" opacity="0.16" stroke="#dc2626" strokeWidth="2" />
            <text x="135" y="38" fontSize="12" fontWeight="700" textAnchor="middle" fill="#dc2626">Нагреватель (T₁)</text>
            <line x1="135" y1="50" x2="135" y2="70" stroke="#dc2626" strokeWidth="2.4" markerEnd="url(#arr-red)" />
            <text x="148" y="64" fontSize="11.5" fontWeight="700" fill="#dc2626">Q₁</text>
            <rect x="65" y="72" width="140" height="36" rx="7" fill="#d97706" opacity="0.16" stroke="#d97706" strokeWidth="2" />
            <text x="135" y="95" fontSize="12" fontWeight="700" textAnchor="middle" fill="currentColor">Рабочее тело</text>
            <line x1="205" y1="90" x2="275" y2="90" stroke="#0d9488" strokeWidth="3" markerEnd="url(#arr-green)" />
            <text x="282" y="94" fontSize="12" fontWeight="700" fill="#0d9488">A = Q₁−Q₂</text>
            <line x1="135" y1="108" x2="135" y2="128" stroke="#2563eb" strokeWidth="2.4" markerEnd="url(#arr-blue)" />
            <text x="148" y="122" fontSize="11.5" fontWeight="700" fill="#2563eb">Q₂</text>
            <rect x="65" y="130" width="140" height="34" rx="7" fill="#2563eb" opacity="0.16" stroke="#2563eb" strokeWidth="2" />
            <text x="135" y="152" fontSize="12" fontWeight="700" textAnchor="middle" fill="#2563eb">Холодильник (T₂)</text>
          </>
        )}

        {ticketId === 12 && (
          <>
            {/* Dry & Wet thermometer */}
            <rect x="92" y="24" width="16" height="90" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="100" cy="122" r="14" fill="#dc2626" opacity="0.8" />
            <rect x="97" y="54" width="6" height="62" fill="#dc2626" opacity="0.8" />
            <text x="100" y="156" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="currentColor">Сухой (t₁)</text>

            <rect x="212" y="24" width="16" height="90" rx="8" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="220" cy="122" r="14" fill="#2563eb" opacity="0.8" />
            <rect x="217" y="76" width="6" height="40" fill="#2563eb" opacity="0.8" />
            <path d="M 208 134 Q 220 142 232 134 L 250 146 L 208 146 Z" fill="#0ea5e9" opacity="0.35" />
            <text x="220" y="160" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="currentColor">Влажный (t₂ ≤ t₁)</text>

            <line x1="115" y1="56" x2="205" y2="76" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
            <text x="160" y="45" fontSize="11" fontWeight="700" textAnchor="middle" fill="#2563eb">Δt = t₁ − t₂</text>
            <text x="160" y="60" fontSize="10" textAnchor="middle" fill="currentColor" opacity="0.7">→ таблица → φ (%)</text>
          </>
        )}

        {ticketId === 13 && (
          <>
            {/* Wetting capillary */}
            <rect x="42" y="102" width="110" height="44" fill="#0ea5e9" opacity="0.18" />
            <line x1="42" y1="102" x2="152" y2="102" stroke="#0284c7" strokeWidth="2" />
            <rect x="85" y="22" width="24" height="124" fill="var(--surface)" stroke="currentColor" strokeWidth="1.8" />
            <path d="M 85 52 Q 97 66 109 52 L 109 146 L 85 146 Z" fill="#0ea5e9" opacity="0.38" />
            <path d="M 85 52 Q 97 66 109 52" fill="none" stroke="#0284c7" strokeWidth="2.4" />
            <text x="97" y="162" fontSize="11" fontWeight="700" textAnchor="middle" fill="#0284c7">Смачивает (θ &lt; 90°)</text>
            {/* Non-wetting capillary */}
            <rect x="208" y="86" width="110" height="60" fill="#64748b" opacity="0.22" />
            <line x1="208" y1="86" x2="318" y2="86" stroke="#475569" strokeWidth="2" />
            <rect x="251" y="22" width="24" height="124" fill="var(--surface)" stroke="currentColor" strokeWidth="1.8" />
            <path d="M 251 118 Q 263 104 275 118 L 275 146 L 251 146 Z" fill="#64748b" opacity="0.45" />
            <path d="M 251 118 Q 263 104 275 118" fill="none" stroke="#334155" strokeWidth="2.4" />
            <text x="263" y="162" fontSize="11" fontWeight="700" textAnchor="middle" fill="currentColor">Не смачивает (θ &gt; 90°)</text>
          </>
        )}

        {ticketId === 14 && (
          <>
            <line x1="32" y1="138" x2="170" y2="138" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <line x1="32" y1="138" x2="32" y2="26" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <polyline points="38,124 72,76 116,76 154,32" fill="none" stroke="#2563eb" strokeWidth="2.8" />
            <text x="94" y="66" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#2563eb">полка T_пл</text>
            <text x="102" y="158" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="currentColor">Кристалл (есть T_пл)</text>

            <line x1="200" y1="138" x2="338" y2="138" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <line x1="200" y1="138" x2="200" y2="26" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arr-ink)" />
            <path d="M 206 124 Q 265 92 326 32" fill="none" stroke="#d97706" strokeWidth="2.8" />
            <text x="270" y="158" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="currentColor">Аморфное (плавный нагрев)</text>
          </>
        )}

        {ticketId === 15 && (
          <>
            {/* Repulsion */}
            <line x1="120" y1="48" x2="240" y2="48" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" />
            <circle cx="120" cy="48" r="16" fill="#dc2626" opacity="0.16" stroke="#dc2626" strokeWidth="2" />
            <text x="120" y="53" fontSize="16" fontWeight="700" textAnchor="middle" fill="#dc2626">+</text>
            <circle cx="240" cy="48" r="16" fill="#dc2626" opacity="0.16" stroke="#dc2626" strokeWidth="2" />
            <text x="240" y="53" fontSize="16" fontWeight="700" textAnchor="middle" fill="#dc2626">+</text>
            <line x1="104" y1="48" x2="54" y2="48" stroke="#dc2626" strokeWidth="2.6" markerEnd="url(#arr-red)" />
            <line x1="256" y1="48" x2="306" y2="48" stroke="#dc2626" strokeWidth="2.6" markerEnd="url(#arr-red)" />
            <text x="180" y="42" fontSize="11" fontWeight="600" textAnchor="middle" fill="currentColor">r · отталкивание</text>
            {/* Attraction */}
            <circle cx="120" cy="118" r="16" fill="#dc2626" opacity="0.16" stroke="#dc2626" strokeWidth="2" />
            <text x="120" y="123" fontSize="16" fontWeight="700" textAnchor="middle" fill="#dc2626">+</text>
            <circle cx="240" cy="118" r="16" fill="#2563eb" opacity="0.16" stroke="#2563eb" strokeWidth="2" />
            <text x="240" y="123" fontSize="18" fontWeight="700" textAnchor="middle" fill="#2563eb">−</text>
            <line x1="136" y1="118" x2="174" y2="118" stroke="#0d9488" strokeWidth="2.6" markerEnd="url(#arr-green)" />
            <line x1="224" y1="118" x2="186" y2="118" stroke="#0d9488" strokeWidth="2.6" markerEnd="url(#arr-green)" />
            <text x="180" y="156" fontSize="12" fontWeight="700" textAnchor="middle" fill="currentColor">F = k·|q₁q₂| / (ε·r²)</text>
          </>
        )}

        {ticketId === 16 && (
          <>
            {/* + charge lines */}
            <circle cx="88" cy="84" r="16" fill="#dc2626" opacity="0.16" stroke="#dc2626" strokeWidth="2" />
            <text x="88" y="90" fontSize="17" fontWeight="700" textAnchor="middle" fill="#dc2626">+</text>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <line
                  key={deg}
                  x1={88 + Math.cos(rad) * 19}
                  y1={84 + Math.sin(rad) * 19}
                  x2={88 + Math.cos(rad) * 52}
                  y2={84 + Math.sin(rad) * 52}
                  stroke="#dc2626"
                  strokeWidth="1.8"
                  markerEnd="url(#arr-red)"
                />
              );
            })}
            <text x="88" y="160" fontSize="11" fontWeight="700" textAnchor="middle" fill="currentColor">из «+» наружу</text>
            {/* Uniform field between plates */}
            <rect x="210" y="28" width="12" height="106" fill="#dc2626" rx="2" />
            <rect x="308" y="28" width="12" height="106" fill="#2563eb" rx="2" />
            {[46, 68, 90, 112].map((y) => (
              <line key={y} x1="224" y1={y} x2="304" y2={y} stroke="#7c3aed" strokeWidth="2.2" markerEnd="url(#arr-ink)" />
            ))}
            <text x="265" y="160" fontSize="11" fontWeight="700" textAnchor="middle" fill="#7c3aed">однородное поле E</text>
          </>
        )}

        {ticketId === 17 && (
          <>
            <rect x="64" y="28" width="14" height="108" fill="#dc2626" rx="2" />
            <rect x="282" y="28" width="14" height="108" fill="#2563eb" rx="2" />
            <text x="71" y="20" fontSize="12" fontWeight="700" textAnchor="middle" fill="#dc2626">φ₁ (+)</text>
            <text x="289" y="20" fontSize="12" fontWeight="700" textAnchor="middle" fill="#2563eb">φ₂ (−)</text>
            {[46, 82, 118].map((y) => (
              <line key={y} x1="80" y1={y} x2="278" y2={y} stroke="#7c3aed" strokeWidth="2.1" markerEnd="url(#arr-ink)" />
            ))}
            <line x1="145" y1="26" x2="145" y2="140" stroke="#0d9488" strokeWidth="2" strokeDasharray="5 4" />
            <line x1="215" y1="26" x2="215" y2="140" stroke="#0d9488" strokeWidth="2" strokeDasharray="5 4" />
            <text x="180" y="160" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#0d9488">E ⊥ эквипотенциальным (U = E·d)</text>
          </>
        )}

        {ticketId === 18 && (
          <>
            <rect x="44" y="42" width="112" height="90" rx="6" fill="#64748b" opacity="0.16" stroke="currentColor" strokeWidth="2" />
            <text x="58" y="68" fontSize="13" fontWeight="700" fill="#2563eb">−</text>
            <text x="58" y="92" fontSize="13" fontWeight="700" fill="#2563eb">−</text>
            <text x="58" y="116" fontSize="13" fontWeight="700" fill="#2563eb">−</text>
            <text x="138" y="68" fontSize="13" fontWeight="700" fill="#dc2626">+</text>
            <text x="138" y="92" fontSize="13" fontWeight="700" fill="#dc2626">+</text>
            <text x="138" y="116" fontSize="13" fontWeight="700" fill="#dc2626">+</text>
            <text x="100" y="92" fontSize="12" fontWeight="700" textAnchor="middle" fill="currentColor">E = 0</text>
            <text x="100" y="156" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="currentColor">Проводник</text>

            <rect x="204" y="42" width="112" height="90" rx="6" fill="#7c3aed" opacity="0.1" stroke="#7c3aed" strokeWidth="2" />
            {[62, 87, 112].map((y) => (
              <g key={y}>
                <ellipse cx="235" cy={y} rx="14" ry="8" fill="none" stroke="#7c3aed" strokeWidth="1.4" />
                <text x="229" y={y + 4} fontSize="10" fontWeight="700" fill="#2563eb">−</text>
                <text x="239" y={y + 4} fontSize="10" fontWeight="700" fill="#dc2626">+</text>
                <ellipse cx="285" cy={y} rx="14" ry="8" fill="none" stroke="#7c3aed" strokeWidth="1.4" />
                <text x="279" y={y + 4} fontSize="10" fontWeight="700" fill="#2563eb">−</text>
                <text x="289" y={y + 4} fontSize="10" fontWeight="700" fill="#dc2626">+</text>
              </g>
            ))}
            <text x="260" y="156" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#7c3aed">Диэлектрик (E = E₀/ε)</text>
          </>
        )}

        {ticketId === 19 && (
          <>
            <line x1="28" y1="84" x2="108" y2="84" stroke="currentColor" strokeWidth="2.4" />
            <line x1="108" y1="36" x2="108" y2="132" stroke="#dc2626" strokeWidth="5" />
            <rect x="114" y="38" width="24" height="92" fill="#7c3aed" opacity="0.22" />
            <line x1="144" y1="36" x2="144" y2="132" stroke="#2563eb" strokeWidth="5" />
            <line x1="144" y1="84" x2="210" y2="84" stroke="currentColor" strokeWidth="2.4" />
            <text x="126" y="88" fontSize="14" fontWeight="700" textAnchor="middle" fill="#7c3aed">ε</text>
            <text x="95" y="42" fontSize="12" fontWeight="700" fill="#dc2626">+q</text>
            <text x="155" y="42" fontSize="12" fontWeight="700" fill="#2563eb">−q</text>
            <line x1="108" y1="146" x2="144" y2="146" stroke="currentColor" strokeWidth="1.2" />
            <text x="126" y="160" fontSize="11" fontWeight="700" textAnchor="middle" fill="currentColor">d</text>
            <text x="285" y="60" fontSize="12" fontWeight="700" textAnchor="middle" fill="currentColor">C = εε₀S / d</text>
            <text x="285" y="88" fontSize="11.5" textAnchor="middle" fill="#7c3aed">Паралл.: C₁ + C₂</text>
            <text x="285" y="114" fontSize="11.5" textAnchor="middle" fill="#2563eb">Послед.: 1/C₁ + 1/C₂</text>
            <text x="285" y="140" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#0d9488">W = CU² / 2</text>
          </>
        )}

        {ticketId === 20 && (
          <>
            {/* Ohm Triangle */}
            <polygon points="88,30 30,132 146,132" fill="#0d9488" opacity="0.1" stroke="#0d9488" strokeWidth="2.2" />
            <line x1="59" y1="81" x2="117" y2="81" stroke="#0d9488" strokeWidth="1.8" />
            <line x1="88" y1="81" x2="88" y2="132" stroke="#0d9488" strokeWidth="1.8" />
            <text x="88" y="69" fontSize="20" fontWeight="800" textAnchor="middle" fill="currentColor">U</text>
            <text x="66" y="118" fontSize="19" fontWeight="800" textAnchor="middle" fill="currentColor">I</text>
            <text x="110" y="118" fontSize="19" fontWeight="800" textAnchor="middle" fill="currentColor">R</text>
            <text x="88" y="156" fontSize="11" fontWeight="700" textAnchor="middle" fill="#0d9488">Треугольник Ома</text>
            {/* Ammeter & Voltmeter */}
            <line x1="176" y1="96" x2="215" y2="96" stroke="currentColor" strokeWidth="2" />
            <circle cx="228" cy="96" r="14" fill="var(--surface)" stroke="#2563eb" strokeWidth="2" />
            <text x="228" y="101" fontSize="12" fontWeight="700" textAnchor="middle" fill="#2563eb">A</text>
            <line x1="242" y1="96" x2="265" y2="96" stroke="currentColor" strokeWidth="2" />
            <rect x="265" y="84" width="52" height="24" fill="var(--surface)" stroke="currentColor" strokeWidth="2" />
            <text x="291" y="101" fontSize="12" fontWeight="700" textAnchor="middle" fill="currentColor">R</text>
            <line x1="317" y1="96" x2="342" y2="96" stroke="currentColor" strokeWidth="2" />
            <polyline points="258,96 258,48 277,48" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="291" cy="48" r="14" fill="var(--surface)" stroke="#dc2626" strokeWidth="2" />
            <text x="291" y="53" fontSize="12" fontWeight="700" textAnchor="middle" fill="#dc2626">V</text>
            <polyline points="305,48 324,48 324,96" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <text x="262" y="156" fontSize="11" textAnchor="middle" fill="currentColor" opacity="0.75">A — послед., V — паралл.</text>
          </>
        )}

        {ticketId === 21 && (
          <>
            {/* Series */}
            <text x="86" y="28" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#0d9488">Последовательно</text>
            <line x1="18" y1="62" x2="38" y2="62" stroke="currentColor" strokeWidth="2" />
            <rect x="38" y="52" width="40" height="20" fill="none" stroke="currentColor" strokeWidth="2" />
            <text x="58" y="66" fontSize="11" fontWeight="700" textAnchor="middle">R₁</text>
            <line x1="78" y1="62" x2="94" y2="62" stroke="currentColor" strokeWidth="2" />
            <rect x="94" y="52" width="40" height="20" fill="none" stroke="currentColor" strokeWidth="2" />
            <text x="114" y="66" fontSize="11" fontWeight="700" textAnchor="middle">R₂</text>
            <line x1="134" y1="62" x2="154" y2="62" stroke="currentColor" strokeWidth="2" />
            <text x="86" y="96" fontSize="11" fontWeight="700" textAnchor="middle" fill="#0d9488">R = R₁ + R₂ (I = const)</text>

            {/* Parallel */}
            <text x="268" y="28" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#2563eb">Параллельно</text>
            <line x1="196" y1="62" x2="218" y2="62" stroke="currentColor" strokeWidth="2" />
            <polyline points="218,62 218,44 246,44" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="246" y="34" width="44" height="20" fill="none" stroke="currentColor" strokeWidth="2" />
            <text x="268" y="48" fontSize="11" fontWeight="700" textAnchor="middle">R₁</text>
            <polyline points="290,44 318,44 318,62" fill="none" stroke="currentColor" strokeWidth="2" />
            <polyline points="218,62 218,80 246,80" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="246" y="70" width="44" height="20" fill="none" stroke="currentColor" strokeWidth="2" />
            <text x="268" y="84" fontSize="11" fontWeight="700" textAnchor="middle">R₂</text>
            <polyline points="290,80 318,80 318,62" fill="none" stroke="currentColor" strokeWidth="2" />
            <line x1="318" y1="62" x2="340" y2="62" stroke="currentColor" strokeWidth="2" />
            <text x="268" y="108" fontSize="11" fontWeight="700" textAnchor="middle" fill="#2563eb">R = R₁R₂/(R₁+R₂) (U = const)</text>

            {/* Full circuit bottom */}
            <rect x="92" y="128" width="176" height="32" rx="6" fill="#0d9488" opacity="0.1" stroke="#0d9488" strokeWidth="1.5" />
            <text x="180" y="149" fontSize="12" fontWeight="700" textAnchor="middle" fill="currentColor">Полная цепь:  I = ℰ / (R + r)</text>
          </>
        )}

        {ticketId === 22 && (
          <>
            <rect x="34" y="34" width="292" height="90" rx="10" fill="#d97706" opacity="0.08" stroke="#d97706" strokeWidth="1.6" />
            <text x="180" y="64" fontSize="18" fontWeight="800" textAnchor="middle" fill="#d97706">Q = I² · R · t</text>
            <text x="108" y="96" fontSize="12" fontWeight="600" textAnchor="middle" fill="currentColor">Последовательно (I = const)</text>
            <text x="108" y="112" fontSize="11" textAnchor="middle" fill="#dc2626">↑ R → больше греется!</text>
            <line x1="184" y1="78" x2="184" y2="116" stroke="currentColor" opacity="0.25" />
            <text x="256" y="96" fontSize="12" fontWeight="600" textAnchor="middle" fill="currentColor">Параллельно (U = const)</text>
            <text x="256" y="112" fontSize="11" textAnchor="middle" fill="#0d9488">↓ R → больше греется!</text>
            <text x="180" y="152" fontSize="12" fontWeight="700" textAnchor="middle" fill="currentColor">1 кВт·ч = 3,6 · 10⁶ Дж · P = UI</text>
          </>
        )}

        {ticketId === 23 && (
          <>
            <line x1="56" y1="138" x2="310" y2="138" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arr-ink)" />
            <line x1="56" y1="138" x2="56" y2="20" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arr-ink)" />
            <polyline points="56,138 118,138 118,98 292,38" fill="none" stroke="#0d9488" strokeWidth="2.8" />
            <circle cx="118" cy="138" r="4" fill="#dc2626" />
            <text x="42" y="30" fontSize="12" fontWeight="700" fill="currentColor">R</text>
            <text x="308" y="154" fontSize="12" fontWeight="700" fill="currentColor">T</text>
            <text x="118" y="156" fontSize="11" fontWeight="700" textAnchor="middle" fill="#dc2626">T_к</text>
            <text x="86" y="128" fontSize="10" fontWeight="700" textAnchor="middle" fill="#dc2626">R = 0</text>
            <text x="220" y="54" fontSize="11" fontWeight="700" textAnchor="middle" fill="#0d9488">R(t) = R₀(1 + αt)</text>
          </>
        )}

        {ticketId === 24 && (
          <>
            <rect x="85" y="42" width="190" height="100" rx="6" fill="#0ea5e9" opacity="0.14" stroke="currentColor" strokeWidth="1.8" />
            <rect x="115" y="24" width="14" height="94" fill="#dc2626" opacity="0.7" />
            <rect x="231" y="24" width="14" height="94" fill="#2563eb" opacity="0.7" />
            <text x="122" y="18" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#dc2626">Анод (+)</text>
            <text x="238" y="18" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#2563eb">Катод (−)</text>
            <line x1="160" y1="74" x2="220" y2="74" stroke="#dc2626" strokeWidth="2.2" markerEnd="url(#arr-red)" />
            <text x="186" y="68" fontSize="11" fontWeight="700" textAnchor="middle" fill="#dc2626">катионы +</text>
            <line x1="200" y1="106" x2="140" y2="106" stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#arr-blue)" />
            <text x="174" y="122" fontSize="11" fontWeight="700" textAnchor="middle" fill="#2563eb">анионы −</text>
            <text x="180" y="162" fontSize="12" fontWeight="700" textAnchor="middle" fill="currentColor">I Закон Фарадея:  m = k · I · t</text>
          </>
        )}

        {ticketId === 25 && (
          <>
            <circle cx="52" cy="84" r="6" fill="#2563eb" />
            <line x1="58" y1="84" x2="112" y2="84" stroke="#2563eb" strokeWidth="2.2" markerEnd="url(#arr-blue)" />
            <circle cx="128" cy="84" r="14" fill="#d97706" opacity="0.22" stroke="#d97706" strokeWidth="2" />
            <text x="128" y="88" fontSize="10" fontWeight="700" textAnchor="middle">атом</text>
            <line x1="142" y1="78" x2="205" y2="48" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arr-blue)" />
            <line x1="142" y1="90" x2="205" y2="120" stroke="#2563eb" strokeWidth="2" markerEnd="url(#arr-blue)" />
            <circle cx="220" cy="44" r="12" fill="#d97706" opacity="0.22" stroke="#d97706" strokeWidth="2" />
            <circle cx="220" cy="124" r="12" fill="#d97706" opacity="0.22" stroke="#d97706" strokeWidth="2" />
            <line x1="232" y1="38" x2="288" y2="26" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arr-red)" />
            <line x1="232" y1="50" x2="288" y2="62" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arr-red)" />
            <line x1="232" y1="118" x2="288" y2="106" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arr-red)" />
            <line x1="232" y1="130" x2="288" y2="142" stroke="#dc2626" strokeWidth="2" markerEnd="url(#arr-red)" />
            <text x="180" y="164" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="currentColor">Лавина ударной ионизации → искра, дуга, молния</text>
          </>
        )}
      </svg>
    </div>
  );
};
