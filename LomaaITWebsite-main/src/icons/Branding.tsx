import { IIconProps } from "@/components/models/IconProps";

const IconBranding = (props: IIconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width || '72'}
      height={props.height || '72'}
      viewBox="0 0 72 72"
    >
      <defs>
        <filter
          id="filter1144891918"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feComponentTransfer
            in="SourceAlpha"
            result="componentTransfer9846019492"
          >
            <feFuncR type="linear" slope="0" intercept="0" />
            <feFuncG type="linear" slope="0" intercept="0" />
            <feFuncB type="linear" slope="0" intercept="0" />
            <feFuncA type="linear" slope="10000" intercept="0" />
          </feComponentTransfer>
          <feComponentTransfer
            in="componentTransfer9846019492"
            result="componentTransfer8570605884"
          >
            <feFuncA type="linear" slope="0.2" intercept="0" />
          </feComponentTransfer>
          <feOffset
            dx="0"
            dy="4"
            in="componentTransfer8570605884"
            result="offset0964991055"
          />
          <feGaussianBlur
            stdDeviation="2"
            in="offset0964991055"
            result="gaussianBlur5106958735"
          />
          <feMerge>
            <feMergeNode in="gaussianBlur5106958735" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#filter1144891918)">
        <defs>
          <linearGradient
            id="linearGradient4833548774"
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
          transform="matrix(1 0 0 1 4 0)"
          fill="url(#linearGradient4833548774)"
        />
        <defs>
          <clipPath id="clipPath7733909573">
            <path
              d="M0 0L30 0L30 30L0 30L0 0Z"
              fillRule="nonzero"
              transform="matrix(1 0 0 1 21 17)"
            />
          </clipPath>
        </defs>
        <g clipPath="url(#clipPath7733909573)">
          <path
            d="M22.1096 3.46241L13.3581 -0.527823Q12.4618 -0.9375 11.2441 -0.9375Q10.0265 -0.9375 9.12942 -0.52746L0.384292 3.46251Q-0.175285 3.71686 -0.50761 4.09106Q-0.9375 4.57511 -0.9375 5.16768Q-0.9375 5.76024 -0.50761 6.24429Q-0.175285 6.61849 0.385497 6.87339L9.05629 10.828Q9.98393 11.2509 11.2494 11.2509Q12.5149 11.2509 13.4424 10.828L22.1144 6.8729Q22.6742 6.61729 23.0054 6.24231Q23.4333 5.75783 23.4322 5.16568Q23.4311 4.57381 23.0016 4.09055Q22.6694 3.71683 22.1096 3.46241ZM12.5802 1.17821L21.3318 5.16845L12.6646 9.12196Q12.1077 9.37588 11.2494 9.37588Q10.3912 9.37588 9.83434 9.12202L1.16406 5.16768L9.90886 1.17785Q10.4347 0.9375 11.2441 0.9375Q12.0536 0.9375 12.5802 1.17821ZM16.1966 13.8411C15.9721 14.3077 16.1683 14.8679 16.6349 15.0924L21.3355 17.3543L12.665 21.3087Q12.1079 21.5624 11.2494 21.5624Q10.3909 21.5624 9.83434 21.3089L1.16344 17.3543L6.00295 15.1827C6.47534 14.9707 6.68645 14.4159 6.47447 13.9435C6.2625 13.4711 5.70771 13.26 5.23533 13.472L0.389623 15.6464Q-0.175358 15.9032 -0.507727 16.2776Q-0.9375 16.7617 -0.9375 17.3543Q-0.9375 17.9469 -0.507727 18.431Q-0.175359 18.8054 0.385497 19.0603L9.05629 23.0149Q9.98417 23.4374 11.2494 23.4374Q12.5147 23.4374 13.442 23.0151L22.1144 19.0598Q22.6742 18.8054 23.0066 18.431Q23.4363 17.9469 23.4363 17.3543Q23.4363 16.7617 23.0066 16.2776Q22.6742 15.9032 22.1133 15.6483L17.4479 13.4029C16.9814 13.1784 16.4212 13.3746 16.1966 13.8411Z"
            fillRule="evenodd"
            transform="matrix(1 0 0 1 24.7559 20.75)"
            fill="rgb(255, 255, 255)"
          />
          <path
            d="M16.0195 -0.383549C15.8077 0.0888994 16.019 0.643624 16.4915 0.855451L21.3383 3.02857L12.6646 6.98388Q12.1077 7.23779 11.2494 7.23779Q10.3912 7.23779 9.83429 6.98392L1.16345 3.0299L6.00886 0.855313C6.48123 0.643316 6.69231 0.0885144 6.48031 -0.383858C6.26832 -0.85623 5.71351 -1.06731 5.24114 -0.855313L0.38958 1.32203Q-0.175358 1.57881 -0.507727 1.9532Q-0.9375 2.4373 -0.9375 3.02988Q-0.9375 3.62246 -0.507727 4.10657Q-0.175359 4.48096 0.385497 4.73589L9.05633 8.68991Q9.98393 9.11279 11.2494 9.11279Q12.5149 9.11279 13.4424 8.68995L22.1144 4.73542Q22.6742 4.48241 23.008 4.10878Q23.44 3.62517 23.4415 3.0321Q23.4429 2.43851 23.0125 1.95344Q22.6803 1.57892 22.1192 1.32387L17.2585 -0.855451C16.7861 -1.06728 16.2314 -0.855998 16.0195 -0.383549Z"
            fillRule="evenodd"
            transform="matrix(1 0 0 1 24.75 28.9813)"
            fill="rgb(255, 255, 255)"
          />
        </g>
      </g>
    </svg>
  );
};

export default IconBranding;
