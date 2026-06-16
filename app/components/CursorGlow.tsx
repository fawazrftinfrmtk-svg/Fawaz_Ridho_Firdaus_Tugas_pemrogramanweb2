"use client";

export default function Background() {
  return (
    <>
      {/* Background grid */}
      <div className="fixed inset-0 grid-bg pointer-events-none z-0"></div>

      {/* Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
    </>
  );
}