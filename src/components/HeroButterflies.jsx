export default function HeroButterflies({ isActive }) {
  return (
    <svg className="hero-butterflies" data-active={isActive} viewBox="0 0 1200 650" aria-hidden="true">
      <defs>
        <linearGradient id="hero-butterfly-gold" x2="0" y2="1">
          <stop stopColor="#fff0ad" />
          <stop offset="0.55" stopColor="#e8b651" />
          <stop offset="1" stopColor="#a9762c" />
        </linearGradient>
        <linearGradient id="hero-butterfly-thread" gradientUnits="userSpaceOnUse" x1="100" x2="1100">
          <stop stopColor="#e8b651" />
          <stop offset="0.35" stopColor="#c89a50" stopOpacity=".35" />
          <stop offset="0.65" stopColor="#c89a50" stopOpacity=".35" />
          <stop offset="1" stopColor="#e8b651" />
        </linearGradient>
      </defs>

      <g className="hero-butterfly-thread" stroke="url(#hero-butterfly-thread)">
        <path pathLength="1" d="M600 325 C510 302 423 309 365 377 C320 429 305 533 239 536 C202 538 185 508 174 472" />
        <path pathLength="1" d="M600 325 C682 351 748 333 784 294 C824 244 828 146 881 118 C917 99 956 122 955 168 C954 207 930 235 926 264" />
      </g>
      <g className="hero-butterfly-wings" stroke="url(#hero-butterfly-gold)">
        <path pathLength="1" d="M174 472 C142 453 111 512 87 482 C71 461 86 439 72 419 C42 374 96 372 140 417 C155 431 165 445 174 463 C194 452 234 462 257 483 C282 508 268 519 245 518 C218 518 203 551 182 518 C172 501 164 484 158 483 C129 508 83 533 77 505 C75 495 61 493 71 480 C86 456 140 454 174 472 C192 498 200 546 183 555 C174 557 171 551 163 560 C140 576 129 528 148 495" />
        <path transform="translate(0 42)" pathLength="1" d="M926 222 C899 182 890 133 904 99 C917 72 930 79 933 97 C936 116 950 119 955 134 C965 167 939 213 926 222 C932 159 984 115 1025 103 C1050 96 1040 119 1035 135 C1027 161 1046 177 1037 201 C1028 228 970 245 926 222 C957 194 1012 194 1043 217 C1074 240 1056 273 1023 268 C985 265 951 247 926 222" />
      </g>
      <g className="hero-butterfly-details" stroke="url(#hero-butterfly-gold)">
        <path d="M175 452 Q185 432 182 414 M183 451 Q201 427 219 425 M167 466 Q115 447 85 411 M176 474 Q232 479 252 502 M160 481 Q130 503 99 503 M166 487 Q183 518 175 542" />
        <path transform="translate(0 42)" d="M908 209 Q892 194 873 191 M911 205 Q897 184 885 177 M924 215 Q910 164 917 113 M933 213 Q979 161 1024 121 M938 224 Q993 221 1022 204 M939 232 Q993 245 1036 247" />
        <path className="hero-butterfly-body" d="M150 506 Q153 482 169 460 Q177 450 181 457 Q179 474 150 506 Z" />
        <path className="hero-butterfly-body" transform="translate(0 42)" d="M947 263 Q933 239 909 222 Q899 214 905 208 Q911 202 922 213 Q940 231 947 263 Z" />
      </g>
    </svg>
  );
}
