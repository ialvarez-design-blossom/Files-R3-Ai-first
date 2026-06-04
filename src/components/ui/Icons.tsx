/* Blossom outline icon set — matches Figma design */

interface IconProps { className?: string; size?: number }

const base = (size = 24) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const })

export const IconFolder = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
  </svg>
)

export const IconDocument = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M9 12h6m-6 4h6M7 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V8l-5-4H7z" />
    <path d="M13 4v4h4" strokeLinejoin="round" />
  </svg>
)

export const IconPhoto = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="M21 15l-5-5L5 21" />
  </svg>
)

export const IconZip = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M9 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V8l-5-4H9z" />
    <path d="M13 4v4h4" />
    <path d="M10 12h1v2h-1v2h1v2h-1" strokeLinecap="round" />
  </svg>
)

export const IconSearch = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <circle cx="11" cy="11" r="7" />
    <path d="M16.5 16.5L21 21" />
  </svg>
)

export const IconX = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

export const IconChevronDown = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M6 9l6 6 6-6" />
  </svg>
)

export const IconChevronLeft = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M15 18l-6-6 6-6" />
  </svg>
)

export const IconChevronRight = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M9 6l6 6-6 6" />
  </svg>
)

export const IconArrowDown = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M12 5v14m-5-5l5 5 5-5" />
  </svg>
)

export const IconArrowLeft = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M19 12H5m5-5l-5 5 5 5" />
  </svg>
)

export const IconDotsVertical = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <circle cx="12" cy="5"  r="1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export const IconCloud = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M3 15a5 5 0 014.9-5.98A7 7 0 0119 12.1 4 4 0 0118 20H7a5 5 0 01-4-8z" />
  </svg>
)

export const IconUsers = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
  </svg>
)

export const IconUser = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

export const IconBriefcase = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
  </svg>
)

export const IconChart = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M3 3v18h18" />
    <path d="M7 16l4-4 4 4 4-4" />
  </svg>
)

export const IconMail = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M2 7l10 7 10-7" />
  </svg>
)

export const IconGlobe = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a15.3 15.3 0 010 20M2 12h20" />
  </svg>
)

export const IconSpeaker = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M3 11v2a9 9 0 009 9 9 9 0 009-9v-2" />
    <path d="M12 2v2m0 18v-2" />
    <rect x="8" y="6" width="8" height="8" rx="1" />
  </svg>
)

export const IconGrid = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <rect x="3"  y="3"  width="7" height="7" rx="1" />
    <rect x="14" y="3"  width="7" height="7" rx="1" />
    <rect x="3"  y="14" width="7" height="7" rx="1" />
    <rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
)

export const IconBell = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 01-3.46 0" />
  </svg>
)

export const IconPlus = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)

export const IconLink = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
  </svg>
)

export const IconXCircle = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M15 9l-6 6M9 9l6 6" />
  </svg>
)

export const IconEye = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

export const IconLock = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 018 0v4" />
  </svg>
)

export const IconShare = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6"  cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
  </svg>
)

export const IconDownload = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <path d="M7 10l5 5 5-5M12 15V3" />
  </svg>
)

export const IconEdit = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
)

export const IconTrash = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M3 6h18M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
    <path d="M10 11v6M14 11v6M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
  </svg>
)

export const IconMove = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" />
  </svg>
)

export const IconCreditCard = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <rect x="1" y="4" width="22" height="16" rx="2" />
    <path d="M1 10h22" />
  </svg>
)

export const IconShoppingBag = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
    <path d="M3 6h18M16 10a4 4 0 01-8 0" />
  </svg>
)

export const IconTicket = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M15 5v2M15 11v2M15 17v2M5 5h14a2 2 0 012 2v3a2 2 0 000 4v3a2 2 0 01-2 2H5a2 2 0 01-2-2v-3a2 2 0 000-4V7a2 2 0 012-2z" />
  </svg>
)

export const IconDotsHorizontal = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <circle cx="5"  cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
  </svg>
)

export const IconUpload = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <path d="M17 8l-5-5-5 5M12 3v12" />
  </svg>
)

export const IconAdmin = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M12 2l3 6.5L22 9.3l-5 4.8 1.2 6.9L12 18l-6.2 3 1.2-6.9L2 9.3l7-0.8L12 2z" fill="currentColor" stroke="none" />
  </svg>
)

export const IconCopy = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
  </svg>
)

export const IconSparkle = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
    <path d="M19 15l.75 2.25L22 18l-2.25.75L19 21l-.75-2.25L16 18l2.25-.75L19 15z" />
    <path d="M5 3l.5 1.5L7 5l-1.5.5L5 7l-.5-1.5L3 5l1.5-.5L5 3z" />
  </svg>
)

export const IconFolderMove = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
    <path d="M9 13h6m0 0l-2.5-2.5M15 13l-2.5 2.5" />
  </svg>
)

export const IconBlossomAI = ({ className, size = 18 }: IconProps) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 15.8105 17.3525"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.90608 0C9.63586 0.000147931 11.1294 0.911278 11.826 2.22949C13.19 2.39829 14.4617 3.18195 15.202 4.46387C15.9757 5.80421 15.9868 7.37495 15.3719 8.67578C15.9872 9.97651 15.9766 11.5471 15.203 12.8877C14.4626 14.17 13.1905 14.9542 11.826 15.123C11.1295 16.4413 9.63589 17.3524 7.90608 17.3525C6.17585 17.3525 4.68256 16.4408 3.98616 15.1221C2.62125 14.9537 1.34885 14.1702 0.608233 12.8877C-0.165673 11.547 -0.177236 9.97575 0.438311 8.6748C-0.176588 7.374 -0.165369 5.80313 0.608233 4.46289C1.34896 3.18026 2.62209 2.39563 3.98714 2.22754C4.68416 0.910309 6.17706 8.08454e-05 7.90608 0ZM7.90511 13.6611C7.59556 14.0036 7.22874 14.3055 6.80745 14.5488C6.39928 14.7845 5.96892 14.9487 5.53206 15.0469C6.07345 15.6969 6.93399 16.1201 7.90608 16.1201C8.87756 16.12 9.73772 15.6972 10.2791 15.0479C9.84253 14.9498 9.41271 14.7852 9.00472 14.5498C8.58285 14.3062 8.21499 14.0041 7.90511 13.6611ZM10.3934 11.9961C9.93423 12.3443 9.40013 12.598 8.81917 12.7295C9.05059 12.999 9.3302 13.2353 9.65511 13.4229C10.0318 13.6402 10.4347 13.7726 10.8407 13.8271C10.8602 13.7032 10.8748 13.577 10.8748 13.4482C10.8748 12.9119 10.6959 12.4146 10.3934 11.9961ZM5.41683 11.9951C5.11514 12.4138 4.93836 12.9121 4.93831 13.4482C4.93831 13.5766 4.95109 13.7026 4.97054 13.8262C5.37653 13.7716 5.77937 13.6393 6.15608 13.4219C6.48031 13.2346 6.75812 12.9976 6.98909 12.7285C6.40887 12.5967 5.8754 12.3432 5.41683 11.9951ZM1.368 9.98047C1.21749 10.7259 1.32519 11.527 1.73519 12.2373C2.15894 12.9709 2.82784 13.473 3.57796 13.7061C3.5718 13.6209 3.56819 13.5348 3.56819 13.4482C3.56824 12.6388 3.84076 11.8862 4.30941 11.2627C3.61349 11.2281 2.91428 11.0343 2.26937 10.6621C1.93433 10.4686 1.63294 10.2387 1.368 9.98047ZM14.4412 9.98047C14.1765 10.2385 13.8766 10.4697 13.5418 10.6631C12.8969 11.0354 12.1978 11.229 11.5018 11.2637C11.9704 11.8871 12.2449 12.6389 12.245 13.4482C12.245 13.5345 12.2403 13.6202 12.2342 13.7051C12.9837 13.4717 13.6526 12.9707 14.076 12.2373C14.4861 11.5268 14.5919 10.726 14.4412 9.98047ZM7.90608 5.8916C6.34873 5.8916 5.08583 7.1536 5.08577 8.71094C5.08577 10.2683 6.34869 11.5312 7.90608 11.5312C9.46333 11.5311 10.7254 10.2682 10.7254 8.71094C10.7254 7.1537 9.4633 5.89177 7.90608 5.8916ZM11.8231 7.43164C11.9546 7.8345 12.0272 8.26417 12.0272 8.71094C12.0272 9.13033 11.963 9.53473 11.8465 9.91602C12.2047 9.8523 12.5583 9.72849 12.8914 9.53613C13.282 9.31051 13.6068 9.01434 13.8612 8.6748C13.607 8.33617 13.2812 8.04157 12.8914 7.81641C12.551 7.61988 12.1893 7.49408 11.8231 7.43164ZM3.98714 7.43066C3.62129 7.49315 3.26015 7.61998 2.91976 7.81641C2.52985 8.0416 2.20333 8.33508 1.94905 8.67383C2.20366 9.01371 2.52975 9.30942 2.92073 9.53516C3.25318 9.72697 3.60564 9.85115 3.96273 9.91504C3.84659 9.5342 3.78401 9.12977 3.78401 8.71094C3.78403 8.26399 3.85555 7.83367 3.98714 7.43066ZM3.57894 3.64453C2.82873 3.87742 2.16 4.37957 1.73616 5.11328C1.32603 5.82365 1.21851 6.6245 1.36898 7.37012C1.6338 7.11218 1.93457 6.88177 2.26937 6.68848C2.9141 6.3164 3.61274 6.12159 4.30843 6.08691C3.84087 5.46387 3.56822 4.71271 3.56819 3.9043C3.56819 3.81702 3.57267 3.73038 3.57894 3.64453ZM12.245 3.9043C12.2449 4.71292 11.9705 5.46377 11.5028 6.08691C12.1985 6.12167 12.8971 6.31732 13.5418 6.68945C13.8761 6.8825 14.1768 7.11262 14.4412 7.37012C14.5913 6.62491 14.4849 5.82426 14.075 5.11426C13.6517 4.38131 12.9833 3.87978 12.2342 3.64648C12.2404 3.73168 12.245 3.8177 12.245 3.9043ZM4.97054 3.52344C4.95078 3.64792 4.93831 3.7749 4.93831 3.9043C4.93834 4.45965 5.12959 4.97262 5.45198 5.39941C5.91652 5.05465 6.45617 4.8056 7.04183 4.68066C6.80139 4.38703 6.50505 4.13074 6.15706 3.92969C5.78002 3.712 5.37688 3.57804 4.97054 3.52344ZM10.8407 3.52441C10.4345 3.57893 10.032 3.71316 9.65511 3.93066C9.30706 4.13161 9.00996 4.38716 8.76937 4.68066C9.35506 4.80555 9.89464 5.05467 10.3592 5.39941C10.6825 4.97273 10.8748 4.45993 10.8748 3.9043C10.8748 3.77517 10.8603 3.64864 10.8407 3.52441ZM7.90608 1.23242C6.93536 1.23249 6.07555 1.65426 5.53401 2.30273C5.97032 2.40096 6.39975 2.56642 6.80745 2.80176C7.22881 3.04512 7.59648 3.34691 7.90608 3.68945C8.21563 3.34723 8.58263 3.04587 9.00374 2.80273C9.4121 2.56705 9.84212 2.40086 10.2791 2.30273C9.73766 1.65404 8.87697 1.23254 7.90608 1.23242Z"
      fill="currentColor"
    />
  </svg>
)

export const IconFolderAdd = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
    <path d="M12 11v4M10 13h4" />
  </svg>
)

export const IconMessageCircle = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" />
  </svg>
)

export const IconChatAlt = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)} fill="none">
    <path d="M5 21H19" stroke="currentColor" strokeWidth="1.3929" strokeLinecap="round" strokeLinejoin="round"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M8.455 14.973C5.145 14.674 2.61 11.692 3.05 8.218C3.433 5.187 6.171 3 9.227 3H15C18.375 3 21.099 5.787 20.997 9.185C20.899 12.469 18.033 15 14.748 15H12.188C11.402 15.785 10.279 16.909 9.307 17.881C8.992 18.196 8.455 17.972 8.455 17.526V14.973Z" stroke="currentColor" strokeWidth="1.3929" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12.177 9.073C12.275 9.171 12.275 9.329 12.177 9.427C12.079 9.525 11.921 9.525 11.823 9.427C11.725 9.329 11.725 9.171 11.823 9.073C11.921 8.975 12.079 8.976 12.177 9.073" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M16.177 9.073C16.275 9.171 16.275 9.329 16.177 9.427C16.079 9.525 15.921 9.525 15.823 9.427C15.725 9.329 15.725 9.171 15.823 9.073C15.921 8.975 16.079 8.976 16.177 9.073" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M8.177 9.073C8.275 9.171 8.275 9.329 8.177 9.427C8.079 9.525 7.921 9.525 7.823 9.427C7.725 9.329 7.725 9.171 7.823 9.073C7.921 8.975 8.079 8.976 8.177 9.073" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export const IconClock = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 3" />
  </svg>
)

export const IconSend = ({ className, size }: IconProps) => (
  <svg className={className} {...base(size)}>
    <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" />
  </svg>
)
