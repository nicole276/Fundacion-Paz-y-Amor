// Sprite de íconos: se monta una vez en el layout; el resto usa <svg><use href="#id"/></svg>
export default function Icons() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <symbol id="logo" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="30" fill="#EADFC8" />
          <path d="M20 36c0-9 6-16 12-16s12 7 12 16" fill="none" stroke="#B2602B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="24" cy="26" r="4.2" fill="#7E8F5B" />
          <circle cx="40" cy="26" r="4.2" fill="#C15B4A" />
          <path d="M16 44c6 5 26 5 32 0" fill="none" stroke="#7E8F5B" strokeWidth="4" strokeLinecap="round" />
        </symbol>
        <symbol id="ic-heart" viewBox="0 0 24 24"><path d="M12 20.2s-7.6-4.6-10-9.3C.5 7.8 2.6 4 6.4 4c2.2 0 3.9 1.1 5.6 3.3C13.7 5.1 15.4 4 17.6 4c3.8 0 5.9 3.8 4.4 6.9-2.4 4.7-10 9.3-10 9.3z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></symbol>
        <symbol id="ic-home" viewBox="0 0 24 24"><path d="M4 11.5 12 4l8 7.5M6 10v9h5v-5h2v5h5v-9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" /></symbol>
        <symbol id="ic-plane" viewBox="0 0 24 24"><path d="M3 13l7-2 5-8 2 1-3 7.5 6-1 1.5 1.5-7 4-1 5-2-.5-1-4-5 3-.5-2z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></symbol>
        <symbol id="ic-nurse" viewBox="0 0 24 24"><circle cx="12" cy="7" r="3.3" fill="none" stroke="currentColor" strokeWidth="1.7" /><path d="M5 21c0-4.5 3-7 7-7s7 2.5 7 7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /><path d="M12 13.5v3m-1.5-1.5h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></symbol>
        <symbol id="ic-gift" viewBox="0 0 24 24"><rect x="4" y="9" width="16" height="11" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M4 9h16M12 9v11M12 9c-2-4-7-4-7-1s4 1 7 1zm0 0c2-4 7-4 7-1s-4 1-7 1z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></symbol>
        <symbol id="ic-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M12 2.5v3M12 18.5v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2.5 12h3M18.5 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></symbol>
        <symbol id="ic-cards" viewBox="0 0 24 24"><rect x="3" y="6" width="12" height="15" rx="1.5" transform="rotate(-8 9 13.5)" fill="none" stroke="currentColor" strokeWidth="1.5" /><rect x="8" y="4" width="12" height="15" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" /></symbol>
        <symbol id="ic-market" viewBox="0 0 24 24"><path d="M4 8l1.5-4h13L20 8M4 8h16M4 8l1 11a1.4 1.4 0 0 0 1.4 1.2h11.2A1.4 1.4 0 0 0 18.9 19L20 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M9 11v3M15 11v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></symbol>
        <symbol id="ic-run" viewBox="0 0 24 24"><circle cx="15" cy="5" r="1.9" fill="currentColor" /><path d="M11 21l2.3-5.5-2.6-2.3.9-4.2 3.3 2.6 3.6-1.3M8 12l3 1.3M7 21l3.6-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        <symbol id="ic-house" viewBox="0 0 24 24"><path d="M4 10.5 12 4l8 6.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /><path d="M6 9.5V20h12V9.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><rect x="10" y="13.5" width="4" height="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></symbol>
        <symbol id="ic-leaf" viewBox="0 0 24 24"><path d="M5 19c-1-7 2-13 14-14 1 11-5 15-14 14z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M6 18c3-5 6-8 11-11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></symbol>
        <symbol id="ic-wa" viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M8.3 8.6c-.2 2.4 1.7 6.4 6.2 7 .9.1 1.4-.6 1.4-1.1l-.1-1-2-.8-.7 1c-1.2-.4-2.6-1.7-3.1-3l1-.8-.7-2-1 .1z" fill="currentColor" /></symbol>
      </defs>
    </svg>
  );
}
