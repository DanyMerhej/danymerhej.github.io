/** Beityy's face as drawn in its logo file, "Dusk". scripts/make-images.mjs reads it from here too. */
export const beityyFace = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="6 6 88 88">
  <defs>
    <radialGradient id="bf-ball" gradientUnits="userSpaceOnUse" cx="34" cy="22" r="80"><stop offset="0" stop-color="#b4d6ff"/><stop offset=".36" stop-color="#7384f8"/><stop offset=".68" stop-color="#6456e6"/><stop offset="1" stop-color="#5136c4"/></radialGradient>
    <radialGradient id="bf-blue" gradientUnits="userSpaceOnUse" cx="22" cy="72" r="30"><stop offset="0" stop-color="#62d8ff" stop-opacity=".85"/><stop offset="1" stop-color="#62d8ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="bf-pink" gradientUnits="userSpaceOnUse" cx="80" cy="30" r="28"><stop offset="0" stop-color="#c98bff" stop-opacity=".8"/><stop offset="1" stop-color="#c98bff" stop-opacity="0"/></radialGradient>
    <radialGradient id="bf-edge" gradientUnits="userSpaceOnUse" cx="44" cy="42" r="56"><stop offset=".74" stop-color="#5136c4" stop-opacity="0"/><stop offset=".93" stop-color="#5136c4" stop-opacity=".4"/><stop offset="1" stop-color="#5136c4" stop-opacity=".65"/></radialGradient>
    <radialGradient id="bf-rim" gradientUnits="userSpaceOnUse" cx="57" cy="60" r="58"><stop offset=".84" stop-color="#fff" stop-opacity="0"/><stop offset=".97" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity=".8"/></radialGradient>
    <radialGradient id="bf-shine" gradientUnits="userSpaceOnUse" cx="31" cy="17" r="14"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".4" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="bf-halo-l" gradientUnits="userSpaceOnUse" cx="33.5" cy="43.5" r="25"><stop offset="0" stop-color="#fff0c4" stop-opacity=".4"/><stop offset=".6" stop-color="#fff0c4" stop-opacity=".2"/><stop offset="1" stop-color="#fff0c4" stop-opacity="0"/></radialGradient>
    <radialGradient id="bf-lamp-l" gradientUnits="userSpaceOnUse" cx="33.5" cy="60" r="17"><stop offset="0" stop-color="#ffdc94"/><stop offset=".42" stop-color="#ffdc94" stop-opacity=".8"/><stop offset="1" stop-color="#ffdc94" stop-opacity="0"/></radialGradient>
    <clipPath id="bf-pane-l"><path d="M23.5 38a10 10 0 0 1 20 0V55.6a3.4 3.4 0 0 1-3.4 3.4h-13.2a3.4 3.4 0 0 1-3.4-3.4Z"/></clipPath>
    <radialGradient id="bf-halo-r" gradientUnits="userSpaceOnUse" cx="66.5" cy="43.5" r="25"><stop offset="0" stop-color="#fff0c4" stop-opacity=".4"/><stop offset=".6" stop-color="#fff0c4" stop-opacity=".2"/><stop offset="1" stop-color="#fff0c4" stop-opacity="0"/></radialGradient>
    <radialGradient id="bf-lamp-r" gradientUnits="userSpaceOnUse" cx="66.5" cy="60" r="17"><stop offset="0" stop-color="#ffdc94"/><stop offset=".42" stop-color="#ffdc94" stop-opacity=".8"/><stop offset="1" stop-color="#ffdc94" stop-opacity="0"/></radialGradient>
    <clipPath id="bf-pane-r"><path d="M56.5 38a10 10 0 0 1 20 0V55.6a3.4 3.4 0 0 1-3.4 3.4h-13.2a3.4 3.4 0 0 1-3.4-3.4Z"/></clipPath>
    <linearGradient id="bf-glass" gradientUnits="userSpaceOnUse" x1="0" y1="28" x2="0" y2="59"><stop offset="0" stop-color="#fffef8"/><stop offset=".5" stop-color="#fff3cf"/><stop offset="1" stop-color="#ffc566"/></linearGradient>
    <clipPath id="bf-round"><circle cx="50" cy="50" r="44"/></clipPath>
  </defs>
  <g clip-path="url(#bf-round)">
    <circle cx="50" cy="50" r="45" fill="url(#bf-ball)"/>
    <circle cx="22" cy="72" r="30" fill="url(#bf-blue)"/>
    <circle cx="80" cy="30" r="28" fill="url(#bf-pink)"/>
    <circle cx="50" cy="50" r="45" fill="url(#bf-edge)"/>
    <circle cx="50" cy="50" r="45" fill="url(#bf-rim)"/>
    <circle cx="31" cy="17" r="14" fill="url(#bf-shine)"/>
  </g>
  <g class="orb-eye">
    <circle cx="33.5" cy="43.5" r="25" fill="url(#bf-halo-l)"/>
    <path d="M23.5 38a10 10 0 0 1 20 0V55.6a3.4 3.4 0 0 1-3.4 3.4h-13.2a3.4 3.4 0 0 1-3.4-3.4Z" fill="none" stroke="#5136c4" stroke-opacity=".42" stroke-width="5" stroke-linejoin="round"/>
    <g clip-path="url(#bf-pane-l)">
      <rect x="22.5" y="27" width="22" height="33" fill="url(#bf-glass)"/>
      <circle cx="33.5" cy="60" r="17" fill="url(#bf-lamp-l)"/>
      <path d="M33.5 28V59M23.5 40.4H43.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.3"/>
      <path d="M33.5 28V59M23.5 40.4H43.5" fill="none" stroke="#6456e6" stroke-opacity=".3" stroke-width="1.3"/>
    </g>
    <path d="M23.5 38a10 10 0 0 1 20 0V55.6a3.4 3.4 0 0 1-3.4 3.4h-13.2a3.4 3.4 0 0 1-3.4-3.4Z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>
  </g>
  <g class="orb-eye">
    <circle cx="66.5" cy="43.5" r="25" fill="url(#bf-halo-r)"/>
    <path d="M56.5 38a10 10 0 0 1 20 0V55.6a3.4 3.4 0 0 1-3.4 3.4h-13.2a3.4 3.4 0 0 1-3.4-3.4Z" fill="none" stroke="#5136c4" stroke-opacity=".42" stroke-width="5" stroke-linejoin="round"/>
    <g clip-path="url(#bf-pane-r)">
      <rect x="55.5" y="27" width="22" height="33" fill="url(#bf-glass)"/>
      <circle cx="66.5" cy="60" r="17" fill="url(#bf-lamp-r)"/>
      <path d="M66.5 28V59M56.5 40.4H76.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.3"/>
      <path d="M66.5 28V59M56.5 40.4H76.5" fill="none" stroke="#6456e6" stroke-opacity=".3" stroke-width="1.3"/>
    </g>
    <path d="M56.5 38a10 10 0 0 1 20 0V55.6a3.4 3.4 0 0 1-3.4 3.4h-13.2a3.4 3.4 0 0 1-3.4-3.4Z" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>
  </g>
</svg>`;
