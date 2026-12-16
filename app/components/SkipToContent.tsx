'use client';

import { useState } from 'react';

export default function SkipToContent() {
  const [focused, setFocused] = useState(false);

  return (
    <a
      href="#main-content"
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{
        position: focused ? 'fixed' : 'absolute',
        top: focused ? 0 : 'auto',
        left: focused ? 0 : '-9999px',
        width: focused ? 'auto' : '1px',
        height: focused ? 'auto' : '1px',
        overflow: focused ? 'visible' : 'hidden',
        padding: focused ? '12px 24px' : 0,
        background: '#f9372c',
        color: '#fff',
        fontSize: '14px',
        fontWeight: 600,
        textDecoration: 'none',
        zIndex: 9999,
      }}
    >
      Preskoči na sadržaj
    </a>
  );
}
