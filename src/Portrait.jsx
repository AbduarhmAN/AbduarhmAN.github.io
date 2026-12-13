import React from 'react'
import { profile } from './profile'

// Keep the original photo intact. The silhouette follows its 1024 × 1536 view,
// while the circular frame crops only the lower part of the shirt.
export default function Portrait() {
  return (
    <svg className="portrait" viewBox="0 0 600 558" role="img" aria-label={profile.name}>
      <defs>
        <clipPath id="frame">
          <circle cx="300" cy="300" r="240" />
          <path d="M170 0h260v250H170Z" />
        </clipPath>
        <clipPath id="silhouette">
          <path d="M0 1040 Q8 954 93 916 Q126 899 187 875 L267 840 322 816 332 803 373 790 378 778 Q383 768 416 759 Q414 679 409 643 Q384 608 369 576 Q349 580 333 559 Q317 544 308 518 Q285 492 289 460 Q292 435 326 449 L320 430 Q316 424 328 422 L320 399 322 390 315 365 306 322 299 301 300 287 292 278 294 266 289 254 296 241 293 229 301 222 300 211 313 202 322 201 330 192 348 190 353 181 350 173 361 162 376 156 380 148 389 143 404 143 411 133 430 133 431 123 445 120 455 124 470 121 479 113 495 117 513 112 526 114 537 107 552 115 567 114 576 121 586 121 595 133 608 134 614 141 630 147 639 145 645 155 657 162 655 177 667 183 665 192 671 199 664 209 679 219 681 234 680 244 686 252 681 270 687 284 684 304 688 316 685 334 688 350 684 371 689 377 Q718 351 737 378 Q761 407 740 453 Q714 522 696 520 L683 515 Q679 608 706 711 L739 732 772 744 774 753 812 766 Q832 777 852 780 L902 795 960 808 Q985 817 1024 823 V1536 H0Z" />
        </clipPath>
        <pattern id="print" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.2" />
        </pattern>
        <path id="spark" d="M0-28C3-9 7-4 24 0 7 3 3 9 0 28-3 9-7 3-24 0-7-4-3-9 0-28Z" />
        <path id="ring" d="M0-46a46 46 0 1 1 0 92 46 46 0 1 1 0-92" />
      </defs>

      <g className="sun-disc">
        <circle cx="300" cy="300" r="240" fill="var(--gold)" />
        <path fill="url(#print)" opacity=".19" d="M64 280A240 240 0 0 0 371 529Q122 451 64 280M342 67Q511 122 532 354A240 240 0 0 0 342 67" />
      </g>

      <g className="orbit" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path pathLength="1" d="M15 423 C-3 347 209 236 410 205 C528 186 589 204 585 246" />
      </g>
      <g clipPath="url(#frame)">
        <g className="print-photo">
          <g transform="translate(44 -43) scale(.5)" clipPath="url(#silhouette)">
            <image href="/hero-portrait.webp" width="1024" height="1536" />
          </g>
        </g>
      </g>
      <g className="orbit trail" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path pathLength="1" d="M585 246 C578 316 389 410 201 448 C99 469 25 463 15 423" />
      </g>
      <g fill="currentColor" className="ink-marks">
        <circle cx="43" cy="360" r="7" />
        <circle cx="566" cy="211" r="5" />
        <use href="#spark" transform="translate(87 121) scale(1.14)" />
        <use href="#spark" transform="translate(124 85) scale(.52)" />
        <use href="#spark" transform="translate(563 346) scale(.66)" />
        <path className="rays" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" d="M452 68q4-15 16-37m5 52q19-21 36-30m-18 53q16-9 30-9" />
      </g>
      <g transform="translate(485 445)">
        <g className="stamp">
          <circle r="65" fill="var(--night)" stroke="var(--bg)" strokeWidth="5" />
          <text className="stamp-type" fill="var(--paper)" fontSize="11.7" letterSpacing="1.65" fontWeight="650">
            <textPath href="#ring" textLength="286">SOFTWARE • AI • AUTOMATION • </textPath>
          </text>
          <path d="m-14-10-12 10 12 10m28-20 12 10-12 10M6-18-6 18" stroke="var(--gold)" strokeWidth="5.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      </g>
    </svg>
  )
}
