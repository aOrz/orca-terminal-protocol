// Terminal Protocol - Original Inline SVG Cyber Icons
export const BRAND_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M12 2L4 5.5V11.5C4 16.5 7.4 20.6 12 22C16.6 20.6 20 16.5 20 11.5V5.5L12 2Z"/>
  <path d="M8.5 9.5L11 12L8.5 14.5"/>
  <path d="M12.5 14.5H15.5"/>
</svg>`;
export const SOUND_ON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M11 5L6 9H2V15H6L11 19V5Z"/>
  <path d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5"/>
  <path d="M18.5 5.5C21.3 8.3 21.3 15.7 18.5 18.5"/>
</svg>`;
export const SOUND_OFF_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M11 5L6 9H2V15H6L11 19V5Z"/>
  <path d="M22 9L16 15"/>
  <path d="M16 9L22 15"/>
</svg>`;
export const MENU_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M4 7H20"/>
  <path d="M4 12H20"/>
  <path d="M4 17H20"/>
</svg>`;
export const REWRITE_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M21 12A9 9 0 0 0 6 5.3L3 8"/>
  <path d="M3 3V8H8"/>
  <path d="M3 12A9 9 0 0 0 18 18.7L21 16"/>
  <path d="M21 21V16H16"/>
</svg>`;
export const ADVANCE_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M5 12H19"/>
  <path d="M13 6L19 12L13 18"/>
</svg>`;
export const RELIC_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <polygon points="12 2 20 7 20 17 12 22 4 17 4 7 12 2"/>
  <circle cx="12" cy="12" r="3"/>
</svg>`;
export function getCardIconSvg(kind) {
    switch (kind) {
        case 'boss':
            return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="12 2 21 7 19 17 12 22 5 17 3 7 12 2"/>
        <path d="M9 10L10.5 11.5L9 13"/>
        <path d="M15 10L13.5 11.5L15 13"/>
        <path d="M9 16H15"/>
      </svg>`;
        case 'enemy':
            return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"/>
        <circle cx="9.5" cy="11" r="1.2" fill="currentColor"/>
        <circle cx="14.5" cy="11" r="1.2" fill="currentColor"/>
        <path d="M9 15.5L12 14L15 15.5"/>
      </svg>`;
        case 'weapon':
            return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M14.5 3.5L20.5 9.5L9.5 20.5H3.5V14.5L14.5 3.5Z"/>
        <path d="M12 6L18 12"/>
        <path d="M7 17L4 20"/>
      </svg>`;
        case 'shield':
            return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 2L4 5.5V11.5C4 16.5 7.4 20.6 12 22C16.6 20.6 20 16.5 20 11.5V5.5L12 2Z"/>
        <path d="M9 12L11 14L15.5 9.5"/>
      </svg>`;
        case 'heal':
            return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="3"/>
        <path d="M12 8V16"/>
        <path d="M8 12H16"/>
      </svg>`;
        case 'cache':
            return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2"/>
        <path d="M3 12H21"/>
        <path d="M12 7V20"/>
        <path d="M8 7C8 4.8 9.8 3.5 12 3.5C14.2 3.5 16 4.8 16 7"/>
      </svg>`;
        case 'event':
            return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M13 2L4 14H12L11 22L20 10H12L13 2Z"/>
      </svg>`;
    }
}
export function getProtocolIconSvg(protocolId) {
    switch (protocolId) {
        case 'infiltrator':
            return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 20L19 5"/>
        <path d="M13 5H19V11"/>
        <path d="M4 11L13 20"/>
      </svg>`;
        case 'bastion':
            return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 2L4 5.5V12C4 16.8 7.5 20.8 12 22C16.5 20.8 20 16.8 20 12V5.5L12 2Z"/>
        <path d="M12 7V17"/>
        <path d="M8 12H16"/>
      </svg>`;
        case 'overclock':
            return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M13 2L4 14H12L11 22L20 10H12L13 2Z"/>
      </svg>`;
    }
}
