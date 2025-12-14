import React, { useState, useEffect } from 'react';
import favIcon from '../assets/tvsLogo.png';
import CompressedSB from './CompressedSB.jsx';
import MobilSB from './MobilSB.jsx';
import Sidebar from './Sidebar.jsx';

/* ------------------ STYLES ------------------ */
const STYLES = {
  DARK_BG: '#121212',
  HEADER_BG: '#1e1e1e',
  LIGHT_TEXT: '#f0f0f0',
  GREY_TEXT: '#999',
  PRIMARY_RED: '#ff4747',
  CARD_BG: '#1c1c1c',
  BORDER: '#333',
};

/* ------------------ MOCK DATA ------------------ */
const MOCK_USER = { name: 'Waqi Shakil' };

const MOCK_CHALLANS = [
  { id: 'AFZ-929', type: 'Seatbelt', vehicle: 'AFZ-929', date: '2025-01-11', amount: 5000, status: 'Pending' },
  { id: 'ABC-292', type: 'Signal Jump', vehicle: 'ABC-292', date: '2025-01-05', amount: 3000, status: 'Paid' },
];

/* ------------------ SCREEN HOOK ------------------ */
const useMobile = () => {
  const [mobile, setMobile] = useState(window.innerWidth < 640);
  useEffect(() => {
    const resize = () => setMobile(window.innerWidth < 640);
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  return mobile;
};

/* ------------------ DASHBOARD ------------------ */
function UserDashboard() {
  const isMobile = useMobile();
  const [isSBOpen, setIsSBOpen] = useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: STYLES.DARK_BG, overflowX: 'hidden' }}>
      <link rel="icon" href={favIcon} />

      {/* SIDEBAR */}
      {isSBOpen ? (
        <CompressedSB open={isSBOpen} setOpen={setIsSBOpen} className="hidden sm:block" />
      ) : (
        <Sidebar open={isSBOpen} setOpen={setIsSBOpen} className="hidden sm:block" />
      )}
      {isMobile && <MobilSB />}

      {/* MAIN CONTENT */}
      <div style={{ flex: 1, color: STYLES.LIGHT_TEXT }}>

        {/* TOP BAR */}
        <header
          style={{
            background: STYLES.HEADER_BG,
            padding: 'clamp(12px,4vw,20px)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h1 style={{ fontSize: 'clamp(18px,4vw,26px)' }}>My Challans</h1>
          <span style={{ color: STYLES.GREY_TEXT }}>Hello, {MOCK_USER.name}</span>
        </header>

        {/* CONTENT */}
        <main style={{ padding: 'clamp(12px,4vw,24px)' }}>

          {/* ALERT CARD */}
          <div
            style={{
              background: '#3e0707',
              border: `1px solid ${STYLES.PRIMARY_RED}`,
              padding: 'clamp(14px,4vw,22px)',
              borderRadius: '10px',
              marginBottom: '20px',
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <h2 style={{ fontSize: 'clamp(16px,4vw,24px)' }}>
              You have {MOCK_CHALLANS.filter(c => c.status === 'Pending').length} pending challans
            </h2>
            <button
              style={{
                background: STYLES.PRIMARY_RED,
                color: 'white',
                border: 'none',
                padding: '10px 18px',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
            >
              Pay Now
            </button>
          </div>

          {/* CHALLANS LIST */}
          {!isMobile ? (
            /* -------- DESKTOP TABLE -------- */
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', background: STYLES.CARD_BG }}>
                <thead>
                  <tr style={{ background: '#2a2a2a' }}>
                    <th style={th}>Type</th>
                    <th style={th}>Vehicle</th>
                    <th style={th}>Date</th>
                    <th style={th}>Amount</th>
                    <th style={th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_CHALLANS.map(c => (
                    <tr key={c.id} style={{ borderBottom: `1px solid ${STYLES.BORDER}` }}>
                      <td style={td}>{c.type}</td>
                      <td style={td}>{c.vehicle}</td>
                      <td style={td}>{c.date}</td>
                      <td style={td}>PKR {c.amount}</td>
                      <td style={td}>
                        <span style={{ color: c.status === 'Pending' ? STYLES.PRIMARY_RED : '#00ff99' }}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            /* -------- MOBILE CARDS -------- */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {MOCK_CHALLANS.map(c => (
                <div
                  key={c.id}
                  style={{
                    background: STYLES.CARD_BG,
                    padding: '16px',
                    borderRadius: '10px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  <strong>{c.type}</strong>
                  <span>Vehicle: {c.vehicle}</span>
                  <span>Date: {c.date}</span>
                  <span>Amount: PKR {c.amount}</span>
                  <span style={{ color: c.status === 'Pending' ? STYLES.PRIMARY_RED : '#00ff99' }}>
                    {c.status}
                  </span>
                  <button
                    style={{
                      marginTop: '10px',
                      background: STYLES.PRIMARY_RED,
                      border: 'none',
                      padding: '8px',
                      borderRadius: '6px',
                      color: 'white',
                    }}
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

/* ------------------ TABLE STYLES ------------------ */
const th = {
  padding: '12px',
  textAlign: 'left',
  fontWeight: '600',
};

const td = {
  padding: '12px',
};

export default UserDashboard;
