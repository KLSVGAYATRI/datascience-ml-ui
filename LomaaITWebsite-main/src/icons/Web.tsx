import { IIconProps } from "@/components/models/IconProps";

const IconWeb = (props: IIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="64"
      height="64"
      viewBox="0 0 64 64"
    >
      <defs>
        <linearGradient
          id="linearGradient1681709328"
          gradientTransform="matrix(64 0 0 64 0 0)"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0.5"
          x2="1"
          y2="0.5"
        >
          <stop offset="0" stopColor="rgb(59, 130, 246)" />
          <stop offset="1" stopColor="rgb(29, 78, 216)" />
        </linearGradient>
      </defs>
      <rect
        width="64"
        height="64"
        rx="8"
        ry="8"
        transform="matrix(1 0 0 1 0 0)"
        fill="url(#linearGradient1681709328)"
      />
      <defs>
        <filter
          id="filter9837038993"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feComponentTransfer
            in="SourceAlpha"
            result="componentTransfer8783270565"
          >
            <feFuncR type="linear" slope="0" intercept="0" />
            <feFuncG type="linear" slope="0" intercept="0" />
            <feFuncB type="linear" slope="0" intercept="0" />
            <feFuncA type="linear" slope="10000" intercept="0" />
          </feComponentTransfer>
          <feComponentTransfer
            in="componentTransfer8783270565"
            result="componentTransfer2244117047"
          >
            <feFuncA type="linear" slope="0.2" intercept="0" />
          </feComponentTransfer>
          <feOffset
            dx="0"
            dy="4"
            in="componentTransfer2244117047"
            result="offset5988379026"
          />
          <feGaussianBlur
            stdDeviation="2"
            in="offset5988379026"
            result="gaussianBlur0538758367"
          />
          <feMerge>
            <feMergeNode in="gaussianBlur0538758367" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#filter9837038993)">
        <defs>
          <clipPath id="clipPath8198629829">
            <path
              d="M0 0L30 0L30 30L0 30L0 0Z"
              fillRule="nonzero"
              transform="matrix(1 0 0 1 17 17)"
            />
          </clipPath>
        </defs>
        <g clipPath="url(#clipPath8198629829)">
          <rect
            width="26.25"
            height="18.75"
            rx="1.875"
            ry="1.875"
            strokeLinejoin="round"
            strokeWidth="1.875"
            transform="matrix(1 0 0 1 18.875 20.75)"
            stroke="rgb(255, 255, 255)"
            fill="transparent"
          />
          <path
            d="M5.625 3.75L5.15625 0L0.46875 0L0 3.75L5.625 3.75Z"
            fillRule="nonzero"
            transform="matrix(1 0 0 1 29.1875 39.5)"
            fill="rgb(255, 255, 255)"
          />
          <path
            d="M4.69474 3.86628L4.22599 0.116283L5.15625 0L5.15625 0.9375L0.46875 0.9375L0.46875 0L1.39901 0.116283L0.93026 3.86628L0 3.75L0 2.8125L5.625 2.8125L5.625 3.75L4.69474 3.86628ZM6.55526 3.63372Q6.5625 3.69163 6.5625 3.75Q6.5625 3.84234 6.54449 3.9329Q6.52647 4.02346 6.49114 4.10877Q6.4558 4.19407 6.4045 4.27085Q6.3532 4.34762 6.28791 4.41291Q6.22262 4.4782 6.14585 4.5295Q6.06907 4.5808 5.98377 4.61614Q5.89846 4.65147 5.8079 4.66949Q5.71734 4.6875 5.625 4.6875L0 4.6875Q-0.0583666 4.6875 -0.116283 4.68026Q-0.207905 4.66881 -0.295533 4.6397Q-0.383161 4.61059 -0.463426 4.56495Q-0.543692 4.5193 -0.61351 4.45888Q-0.683329 4.39845 -0.740018 4.32557Q-0.796706 4.25268 -0.838086 4.17014Q-0.879467 4.08759 -0.903948 3.99856Q-0.928429 3.90953 -0.935071 3.81744Q-0.941713 3.72534 -0.93026 3.63372L-0.46151 -0.116283Q-0.450969 -0.20061 -0.425436 -0.281668Q-0.399903 -0.362726 -0.36021 -0.437871Q-0.320518 -0.513016 -0.267959 -0.579798Q-0.215401 -0.646581 -0.15169 -0.702823Q-0.0879792 -0.759066 -0.0151934 -0.802935Q0.0575924 -0.846805 0.13708 -0.87687Q0.216568 -0.906936 0.300167 -0.922218Q0.383766 -0.9375 0.46875 -0.9375L5.15625 -0.9375Q5.24123 -0.9375 5.32483 -0.922218Q5.40843 -0.906936 5.48792 -0.87687Q5.56741 -0.846804 5.64019 -0.802935Q5.71298 -0.759066 5.77669 -0.702823Q5.8404 -0.646581 5.89296 -0.579798Q5.94552 -0.513016 5.98521 -0.437871Q6.0249 -0.362726 6.05044 -0.281668Q6.07597 -0.20061 6.08651 -0.116283L6.55526 3.63372Z"
            fillRule="nonzero"
            transform="matrix(1 0 0 1 29.1875 39.5)"
            fill="rgb(255, 255, 255)"
          />
          <path
            d="M-0.9375 0C-0.9375 0.517762 -0.517762 0.9375 0 0.9375L13.125 0.9375C13.6428 0.9375 14.0625 0.517762 14.0625 0C14.0625 -0.517762 13.6428 -0.9375 13.125 -0.9375L0 -0.9375C-0.517762 -0.9375 -0.9375 -0.517762 -0.9375 0Z"
            fillRule="evenodd"
            transform="matrix(1 0 0 1 25.4375 43.25)"
            fill="rgb(255, 255, 255)"
          />
          <path
            d="M0 0L0 2.8125C0.00144809 3.32967 0.185019 3.7711 0.550712 4.13679C0.916405 4.50248 1.35783 4.68605 1.875 4.6875L24.375 4.6875C24.8922 4.68605 25.3336 4.50248 25.6993 4.13679C26.065 3.7711 26.2486 3.32967 26.25 2.8125L26.25 0L0 0ZM13.125 3.75C12.8661 3.75 12.6451 3.65847 12.4621 3.47541C12.279 3.29235 12.1875 3.07138 12.1875 2.8125C12.1875 2.55362 12.279 2.33264 12.4621 2.14959C12.6451 1.96653 12.8661 1.875 13.125 1.875C13.3839 1.875 13.6049 1.96653 13.7879 2.14959C13.971 2.33264 14.0625 2.55362 14.0625 2.8125C14.0625 3.07138 13.971 3.29235 13.7879 3.47541C13.6049 3.65847 13.3839 3.75 13.125 3.75Z"
            fillRule="nonzero"
            transform="matrix(1 0 0 1 18.875 34.8125)"
            fill="rgb(255, 255, 255)"
          />
        </g>
      </g>
    </svg>
  );
};

export default IconWeb;
