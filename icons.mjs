const paths={
calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h1m3 0h1m3 0h1m-9 3h1m3 0h1"/>',
dice:'<g transform="rotate(15 12 12)"><rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path stroke-width="3" d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/></g>',
stats:'<rect x="2.5" y="11" width="5" height="10" rx="1.2"/><rect x="9.5" y="3" width="5" height="18" rx="1.2"/><rect x="16.5" y="7" width="5" height="14" rx="1.2"/>',
help:'<circle cx="12" cy="12" r="9.5"/><path d="M9.2 9a2.85 2.85 0 1 1 4 2.6c-.85.4-1.2 1-1.2 1.9m0 3.25v.1"/>',
gear:'<path d="m10 2-.6 2.1-2.3 1.3L5 5 3 8.4 4.5 10v3.8L3 15.6 5 19l2.3-.4 2.1 1.3.6 2.1h4l.6-2.1 2.1-1.3 2.3.4 2-3.4-1.5-1.8V10L21 8.4 19 5l-2.1.4-2.3-1.3L14 2z"/><circle cx="12" cy="12" r="3.6"/>',
abc:'<path d="m1 18 5.5-13L12 18M3 14h7m12-4v8m0-4a4 4 0 1 1-8 0 4 4 0 1 1 8 0"/>',
calc:'<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8m-8 5h.1m3.9 0h.1m3.9 0h.1M8 17h.1m3.9 0h.1m3.9 0h.1"/>',
star:'<path fill="#ffd452" stroke="#ffdc61" d="m12 2 3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5L7 14.5l-5-5 7-1z"/>',
clock:'<circle cx="12" cy="14" r="8"/><path d="M12 10v4l3 1.5M10 2h4M12 2v3m6.5 2 1.7-1.8"/>',
shuffle:'<path d="M3 6h2c6 0 8 12 14 12h2m-3-3 3 3-3 3M3 18h2c2 0 3.5-1.7 4.7-3.3M14 9c1-1.5 2.3-3 5-3h2m-3-3 3 3-3 3"/>',
delete:'<path d="M9 5h11q2 0 2 2v10q0 2-2 2H9l-7-7zm2.5 4.5 5 5m0-5-5 5"/>',
check:'<path d="m4 12 5 5L20 6" stroke-width="2.8"/>',
close:'<path d="m6 6 12 12M18 6 6 18"/>',
bulb:'<path d="M9.5 21h5m-5-4c0-3-4-4-4-8a6.5 6.5 0 1 1 13 0c0 4-4 5-4 8z"/>',
refresh:'<path d="M21 11a9 9 0 1 0-2 7M21 4v7h-7"/>',
flag:'<path d="M5 22V3c6-4 8 4 15 0v11c-7 4-9-4-15 0"/>',
share:'<path d="M12 15V3m-4 4 4-4 4 4M5 12H3v9h18v-9h-2"/>',
undo:'<path d="M3 10h12a6 6 0 0 1 0 12M8 5l-5 5 5 5"/>',
keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.1m3.4 0h.1M12 9h.1m3.4 0h.1M19 9h.1M5 12h.1m3.4 0h.1M12 12h.1m3.4 0h.1M19 12h.1M8 15.5h8"/>'
}
export const icon=k=>'<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+paths[k]+'</svg>'
