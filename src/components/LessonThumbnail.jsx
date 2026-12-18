import React, { useId } from 'react';

/**
 * Educational SVG thumbnail renderer mapped to each syllabus topic category.
 * Uses unique per-instance SVG IDs so multiple cards never collide.
 */
export function LessonThumbnail({ category = 'algebra', className = '' }) {
  const uid = useId().replace(/:/g, '');

  const wrap = (gradientClass, svgBody) => (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${gradientClass} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 160 88" className="w-full h-full" fill="none">
        {svgBody}
      </svg>
    </div>
  );

  switch (category) {
    case 'counting-numbers':
      return wrap(
        'bg-gradient-to-br from-[#EFF6FF] via-[#DBEAFE] to-[#E0E7FF]',
        <>
          <rect x="24" y="24" width="32" height="40" rx="7" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
          <text x="40" y="50" textAnchor="middle" fill="#2563EB" fontSize="16" fontWeight="700">1</text>
          <rect x="64" y="18" width="32" height="46" rx="7" fill="#3B82F6" />
          <text x="80" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700">2</text>
          <rect x="104" y="28" width="32" height="36" rx="7" fill="#FFFFFF" stroke="#A5B4FC" strokeWidth="1.5" />
          <text x="120" y="52" textAnchor="middle" fill="#4F46E5" fontSize="16" fontWeight="700">3</text>
        </>
      );

    case 'addition':
      return wrap(
        'bg-gradient-to-br from-[#EAF3FF] via-[#DCEBFF] to-[#EDE9FE]',
        <>
          <circle cx="80" cy="24" r="13" fill="#3B82F6" />
          <text x="80" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">10</text>
          <path d="M72 35 L50 53 M88 35 L110 53" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="46" cy="61" r="12" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.8" />
          <text x="46" y="65" textAnchor="middle" fill="#1D4ED8" fontSize="12" fontWeight="700">6</text>
          <circle cx="114" cy="61" r="12" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="1.8" />
          <text x="114" y="65" textAnchor="middle" fill="#1D4ED8" fontSize="12" fontWeight="700">4</text>
          <rect x="77" y="54" width="6" height="14" rx="2" fill="#6366F1" />
          <rect x="73" y="58" width="14" height="6" rx="2" fill="#6366F1" />
        </>
      );

    case 'subtraction':
      return wrap(
        'bg-gradient-to-br from-[#EEF2FF] via-[#E0E7FF] to-[#FCE7F3]',
        <>
          <rect x="26" y="34" width="22" height="22" rx="5" fill="#6366F1" />
          <rect x="52" y="34" width="22" height="22" rx="5" fill="#818CF8" />
          <rect x="86" y="34" width="22" height="22" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeDasharray="3 2" strokeWidth="1.5" />
          <rect x="112" y="34" width="22" height="22" rx="5" fill="#FFFFFF" stroke="#CBD5E1" strokeDasharray="3 2" strokeWidth="1.5" />
          <rect x="66" y="18" width="28" height="6" rx="3" fill="#EF4444" />
        </>
      );

    case 'multiplication':
      return wrap(
        'bg-gradient-to-br from-[#F0F7FF] via-[#E0EDFF] to-[#EDE9FE]',
        <>
          {/* 3x3 array of dots */}
          {[0, 1, 2].map((row) =>
            [0, 1, 2].map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={38 + col * 18}
                cy={24 + row * 18}
                r="6"
                fill={row === 1 ? '#6366F1' : '#3B82F6'}
              />
            ))
          )}
          <g transform="translate(116 44) rotate(45)">
            <rect x="-4" y="-14" width="8" height="28" rx="4" fill="#4F46E5" />
            <rect x="-14" y="-4" width="28" height="8" rx="4" fill="#4F46E5" />
          </g>
        </>
      );

    case 'division':
      return wrap(
        'bg-gradient-to-br from-[#ECFDF5] via-[#E0F2FE] to-[#EEF2FF]',
        <>
          <rect x="22" y="22" width="44" height="44" rx="10" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
          <circle cx="37" cy="37" r="5" fill="#2563EB" />
          <circle cx="51" cy="51" r="5" fill="#2563EB" />
          <rect x="94" y="22" width="44" height="44" rx="10" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
          <circle cx="109" cy="37" r="5" fill="#10B981" />
          <circle cx="123" cy="51" r="5" fill="#10B981" />
          <rect x="70" y="41" width="20" height="5" rx="2.5" fill="#4F46E5" />
          <circle cx="80" cy="33" r="3.2" fill="#4F46E5" />
          <circle cx="80" cy="54" r="3.2" fill="#4F46E5" />
        </>
      );

    case 'fractions':
      return wrap(
        'bg-gradient-to-br from-[#EFF6FF] via-[#E0E7FF] to-[#F3E8FF]',
        <>
          <circle cx="54" cy="44" r="24" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
          <path d="M54 44 L54 20 A24 24 0 0 1 78 44 Z" fill="#3B82F6" />
          <path d="M54 44 L78 44 A24 24 0 0 1 54 68 Z" fill="#6366F1" />
          <path d="M54 44 L54 68 A24 24 0 0 1 30 44 Z" fill="#93C5FD" />
          <text x="114" y="38" textAnchor="middle" fill="#1E293B" fontSize="15" fontWeight="700">3</text>
          <line x1="100" y1="44" x2="128" y2="44" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
          <text x="114" y="61" textAnchor="middle" fill="#2563EB" fontSize="15" fontWeight="700">4</text>
        </>
      );

    case 'decimals':
      return wrap(
        'bg-gradient-to-br from-[#F0F9FF] via-[#E0F2FE] to-[#EEF2FF]',
        <>
          <rect x="26" y="22" width="108" height="44" rx="10" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="1.5" />
          <text x="48" y="51" textAnchor="middle" fill="#1E293B" fontSize="20" fontWeight="700">0</text>
          <circle cx="67" cy="51" r="3.5" fill="#2563EB" />
          <text x="86" y="51" textAnchor="middle" fill="#2563EB" fontSize="20" fontWeight="700">2</text>
          <text x="112" y="51" textAnchor="middle" fill="#6366F1" fontSize="20" fontWeight="700">5</text>
        </>
      );

    case 'percentage':
      return wrap(
        'bg-gradient-to-br from-[#F3EFFF] via-[#EDE9FE] to-[#FCE7F3]',
        <>
          <circle cx="58" cy="44" r="23" fill="#F59E0B" />
          <path d="M58 44 L58 21 A23 23 0 0 0 35 44 Z" fill="#14B8A6" />
          <path d="M58 44 L35 44 A23 23 0 0 0 58 67 Z" fill="#3B82F6" />
          <path d="M63 40 L63 17 A23 23 0 0 1 86 40 Z" fill="#FB923C" />
          <text x="116" y="53" textAnchor="middle" fill="#6D28D9" fontSize="24" fontWeight="800">%</text>
        </>
      );

    case 'ratio-proportion':
      return wrap(
        'bg-gradient-to-br from-[#F8FAFC] via-[#EEF2FF] to-[#E0F2FE]',
        <>
          <path d="M18 68 H142 M80 12 V76" stroke="#94A3B8" strokeWidth="1.2" />
          <path d="M40 16 Q80 104 120 16" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <rect x="26" y="24" width="22" height="10" rx="4" fill="#3B82F6" />
          <rect x="26" y="38" width="34" height="10" rx="4" fill="#10B981" />
          <circle cx="80" cy="60" r="3.2" fill="#2563EB" />
        </>
      );

    case 'measurement':
      return wrap(
        'bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#E0F2FE]',
        <>
          <rect x="20" y="30" width="120" height="28" rx="6" fill="#FDE047" stroke="#EAB308" strokeWidth="1.5" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((tick) => (
            <line
              key={tick}
              x1={32 + tick * 12}
              y1="30"
              x2={32 + tick * 12}
              y2={tick % 2 === 0 ? '43' : '38'}
              stroke="#713F12"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          ))}
          <text x="80" y="53" textAnchor="middle" fill="#854D0E" fontSize="9.5" fontWeight="700">cm / m</text>
        </>
      );

    case 'volume-cubes':
      return wrap(
        'bg-gradient-to-br from-[#EBF5FF] via-[#DCEEFF] to-[#E0E7FF]',
        <>
          {/* Isometric 3D cube */}
          <polygon points="80,16 112,30 80,44 48,30" fill="#93C5FD" />
          <polygon points="48,30 80,44 80,74 48,60" fill="#3B82F6" />
          <polygon points="112,30 80,44 80,74 112,60" fill="#1D4ED8" />
          <path d="M64 23 L96 37 M64 37 L96 23" stroke="#EFF6FF" strokeOpacity="0.65" strokeWidth="1.2" />
        </>
      );

    case 'time':
      return wrap(
        'bg-gradient-to-br from-[#EFF6FF] via-[#EDE9FE] to-[#FDF2F8]',
        <>
          <circle cx="80" cy="44" r="28" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.5" />
          <circle cx="80" cy="44" r="3" fill="#1E293B" />
          <line x1="80" y1="44" x2="80" y2="25" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="80" y1="44" x2="96" y2="50" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="80" cy="20" r="1.5" fill="#94A3B8" />
          <circle cx="104" cy="44" r="1.5" fill="#94A3B8" />
          <circle cx="80" cy="68" r="1.5" fill="#94A3B8" />
          <circle cx="56" cy="44" r="1.5" fill="#94A3B8" />
        </>
      );

    case 'speed-rate':
      return wrap(
        'bg-gradient-to-br from-[#ECFDF5] via-[#E0F2FE] to-[#EFF6FF]',
        <>
          <path d="M40 58 A40 40 0 0 1 120 58" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
          <path d="M40 58 A40 40 0 0 1 104 26" stroke="#2563EB" strokeWidth="8" strokeLinecap="round" />
          <line x1="80" y1="58" x2="102" y2="33" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
          <circle cx="80" cy="58" r="5" fill="#1E293B" />
          <text x="80" y="75" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">d / t</text>
        </>
      );

    case 'money':
      return wrap(
        'bg-gradient-to-br from-[#ECFDF5] via-[#D1FAE5] to-[#FEF9C3]',
        <>
          <rect x="26" y="28" width="76" height="40" rx="7" fill="#10B981" />
          <rect x="32" y="34" width="64" height="28" rx="4" stroke="#A7F3D0" strokeWidth="1.5" />
          <text x="64" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">$</text>
          <circle cx="116" cy="50" r="17" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
          <text x="116" y="55" textAnchor="middle" fill="#713F12" fontSize="13" fontWeight="800">¢</text>
        </>
      );

    case 'patterns':
      return wrap(
        'bg-gradient-to-br from-[#FDF4FF] via-[#EDE9FE] to-[#E0F2FE]',
        <>
          <circle cx="32" cy="44" r="11" fill="#3B82F6" />
          <rect x="54" y="33" width="22" height="22" rx="4" fill="#8B5CF6" />
          <polygon points="98,32 110,55 86,55" fill="#10B981" />
          <circle cx="128" cy="44" r="11" fill="#3B82F6" />
        </>
      );

    case 'algebra-terms':
      return wrap(
        'bg-gradient-to-br from-[#EAF3FF] via-[#DCEBFF] to-[#EDE9FE]',
        <>
          <rect x="22" y="20" width="52" height="48" rx="10" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.6" />
          <text x="48" y="50" textAnchor="middle" fill="#2563EB" fontSize="17" fontWeight="800">3x</text>
          <rect x="78" y="40" width="12" height="6" rx="3" fill="#6366F1" />
          <rect x="81" y="37" width="6" height="12" rx="3" fill="#6366F1" />
          <rect x="94" y="20" width="44" height="48" rx="10" fill="#4F46E5" />
          <text x="116" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800">2y</text>
        </>
      );

    case 'algebra':
      return wrap(
        'bg-[#263547]',
        <>
          <rect x="6" y="6" width="148" height="76" rx="8" stroke="#475569" strokeWidth="1.5" />
          <text x="80" y="50" textAnchor="middle" fill="#F8FAFC" fontSize="19" fontWeight="700">
            2x + y = 10
          </text>
          <circle cx="136" cy="70" r="9" fill="#38BDF8" fillOpacity="0.25" />
        </>
      );

    case 'number-lines':
      return wrap(
        'bg-gradient-to-br from-[#F0F7FF] via-[#E8EEFC] to-[#EEF2FF]',
        <>
          <line x1="20" y1="50" x2="140" y2="50" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M24 46 L17 50 L24 54 M136 46 L143 50 L136 54" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          {[-2, -1, 0, 1, 2].map((n, idx) => (
            <g key={n}>
              <line x1={38 + idx * 21} y1="45" x2={38 + idx * 21} y2="55" stroke="#64748B" strokeWidth="1.6" />
              <text x={38 + idx * 21} y="68" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">
                {n}
              </text>
            </g>
          ))}
          <line x1="59" y1="30" x2="101" y2="30" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
          <circle cx="59" cy="30" r="4.5" fill="#2563EB" />
          <circle cx="101" cy="30" r="4.5" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
        </>
      );

    case 'cartesian-coordinates':
      return wrap(
        'bg-gradient-to-br from-[#F1F5FF] via-[#E8EEFC] to-[#F3E8FF]',
        <>
          <path d="M20 20 H140 M20 44 H140 M20 68 H140 M40 10 V78 M80 10 V78 M120 10 V78" stroke="#CBD5E1" strokeOpacity="0.5" strokeWidth="1" />
          <path d="M18 52 H144 M76 8 V80" stroke="#64748B" strokeWidth="1.5" />
          <path d="M32 72 L124 18" stroke="#3B82F6" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="56" cy="58" r="3.8" fill="#EF4444" />
          <circle cx="100" cy="32" r="3.8" fill="#2563EB" />
        </>
      );

    case 'geometry-shapes':
      return wrap(
        'bg-gradient-to-br from-[#EBF5FF] via-[#DCEEFF] to-[#E0E7FF]',
        <>
          <polygon points="38,62 60,22 82,62" fill="#3B82F6" />
          <rect x="92" y="26" width="34" height="34" rx="5" fill="#FACC15" />
          <circle cx="82" cy="64" r="9" fill="#10B981" />
        </>
      );

    case 'angles-lines':
      return wrap(
        'bg-gradient-to-br from-[#EEF2FF] via-[#E0E7FF] to-[#E0F2FE]',
        <>
          <line x1="30" y1="64" x2="130" y2="64" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="30" y1="64" x2="112" y2="20" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M66 64 A36 36 0 0 0 58 49" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" fill="none" />
          <text x="74" y="54" fill="#B45309" fontSize="11" fontWeight="700">θ°</text>
        </>
      );

    case 'circles':
      return wrap(
        'bg-gradient-to-br from-[#E0F2FE] via-[#DBEAFE] to-[#EDE9FE]',
        <>
          <circle cx="80" cy="44" r="26" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.5" />
          <circle cx="80" cy="44" r="3.5" fill="#1E293B" />
          <line x1="80" y1="44" x2="106" y2="44" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
          <text x="93" y="39" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">r</text>
        </>
      );

    case 'area-perimeter':
      return wrap(
        'bg-gradient-to-br from-[#ECFDF5] via-[#E0F2FE] to-[#EFF6FF]',
        <>
          <rect x="34" y="20" width="92" height="48" rx="4" fill="#BFDBFE" stroke="#2563EB" strokeWidth="2.5" />
          <path d="M57 20 V68 M80 20 V68 M103 20 V68 M34 44 H126" stroke="#60A5FA" strokeWidth="1.2" />
          <text x="80" y="48" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">A = l × w</text>
        </>
      );

    case 'congruence-similarity':
      return wrap(
        'bg-gradient-to-br from-[#F0F7FF] via-[#E0E7FF] to-[#EDE9FE]',
        <>
          <polygon points="28,66 28,28 70,66" fill="#3B82F6" fillOpacity="0.9" />
          <rect x="28" y="57" width="9" height="9" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="88,66 88,38 118,66" fill="#6366F1" fillOpacity="0.9" />
          <text x="128" y="56" fill="#4338CA" fontSize="13" fontWeight="700">≅</text>
        </>
      );

    case 'statistics-graphs':
      return wrap(
        'bg-gradient-to-br from-[#EFF6FF] via-[#E0F2FE] to-[#F3E8FF]',
        <>
          <line x1="26" y1="68" x2="136" y2="68" stroke="#64748B" strokeWidth="1.6" />
          <rect x="36" y="42" width="16" height="26" rx="3" fill="#60A5FA" />
          <rect x="60" y="26" width="16" height="42" rx="3" fill="#3B82F6" />
          <rect x="84" y="34" width="16" height="34" rx="3" fill="#818CF8" />
          <rect x="108" y="18" width="16" height="50" rx="3" fill="#4F46E5" />
        </>
      );

    case 'probability':
      return wrap(
        'bg-gradient-to-br from-[#FFF7ED] via-[#FEF3C7] to-[#EDE9FE]',
        <>
          <defs>
            <linearGradient id={`${uid}-die`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F1F5F9" />
            </linearGradient>
          </defs>
          <rect x="32" y="20" width="44" height="44" rx="9" fill={`url(#${uid}-die)`} stroke="#CBD5E1" strokeWidth="1.6" />
          <circle cx="44" cy="32" r="3.5" fill="#2563EB" />
          <circle cx="54" cy="42" r="3.5" fill="#2563EB" />
          <circle cx="64" cy="52" r="3.5" fill="#2563EB" />
          <circle cx="108" cy="44" r="20" fill="#FFFFFF" stroke="#A78BFA" strokeWidth="2" />
          <path d="M108 44 L108 24 A20 20 0 0 1 128 44 Z" fill="#8B5CF6" />
          <line x1="108" y1="44" x2="120" y2="30" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />
        </>
      );

    default:
      return wrap(
        'bg-gradient-to-br from-[#EFF6FF] to-[#EDE9FE]',
        <>
          <circle cx="80" cy="44" r="20" fill="#3B82F6" fillOpacity="0.2" />
          <text x="80" y="49" textAnchor="middle" fill="#2563EB" fontSize="14" fontWeight="700">Math</text>
        </>
      );
  }
}
