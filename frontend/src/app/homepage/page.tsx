// HomePage.tsx
import React from "react";
import Image from "next/image";
import styles from "./HomePage.module.css";

/* ---------- DỮ LIỆU GIẢ LẬP KPI TABLE ---------- */
type Row = {
  branch: string;
  dungHen: number;   // % đúng hẹn
  tgxlTK: number;    // TGXL TK
  tgxlBT: number;    // TGXL BT
  cll2: number;      // % CLL2
  csat12: number;    // % CSAT 12
  nsld: number;      // NSLD
  rm: number;        // % RM
  tong: number;      // Tổng điểm
  xepLoai: "Xuất sắc" | "Tốt" | "Khá" | "Trung bình" | "Kém";
};

const rows: Row[] = [
  { branch: "Phuong Nam DTP", dungHen: 97.08, tgxlTK: 17.69, tgxlBT: 9.11, cll2: 7.53, csat12: 9.74, nsld: 8.51, rm: 6.81, tong: 88.6, xepLoai: "Khá" },
  { branch: "Phuong Nam AGG", dungHen: 96.28, tgxlTK: 16.02, tgxlBT: 8.91, cll2: 9.31, csat12: 9.13, nsld: 8.02, rm: 6.05, tong: 86.7, xepLoai: "Khá" },
  { branch: "Phuong Nam TVH", dungHen: 95.14, tgxlTK: 18.40, tgxlBT: 9.58, cll2: 8.21, csat12: 9.01, nsld: 7.80, rm: 6.25, tong: 85.3, xepLoai: "Khá" },
  { branch: "Phuong Nam HGG", dungHen: 93.88, tgxlTK: 20.12, tgxlBT: 10.55, cll2: 7.88, csat12: 8.45, nsld: 7.12, rm: 6.70, tong: 82.1, xepLoai: "Trung bình" },
  { branch: "Phuong Nam KGG", dungHen: 89.30, tgxlTK: 22.95, tgxlBT: 12.21, cll2: 6.50, csat12: 7.62, nsld: 6.35, rm: 7.10, tong: 76.4, xepLoai: "Trung bình" },
];

/* ---------- LINE CHART (giữ chart cũ, dời lên trái) ---------- */
const ChartSVG = () => {
  const hours = [1.5, 2.4, 1, 1.3, 4, 2.8, 2];
  const maxY = 6, h = 260, pad = 32;
  const w = 1000;
  const stepX = (w - pad * 2) / (hours.length - 1);
  const toY = (v: number) => h - pad - (v / maxY) * (h - pad * 2);
  const toX = (i: number) => pad + i * stepX;
  const pathD = hours.map((v, i) => `${i ? "L" : "M"} ${toX(i)} ${toY(v)}`).join(" ");
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} className={styles.chart}>
      {[0, 1, 2, 3, 4, 5, 6].map((y) => {
        const Y = toY(y);
        return <line key={y} x1={pad} y1={Y} x2={w - pad} y2={Y} className={styles.grid} />;
      })}
      <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} className={styles.axis} />
      <line x1={pad} y1={pad} x2={pad} y2={h - pad} className={styles.axis} />
      <path d={pathD} className={styles.line} />
      {hours.map((v, i) => (
        <g key={i}>
          <circle cx={toX(i)} cy={toY(v)} r="5" className={styles.point} />
          <text x={toX(i)} y={toY(v) - 10} className={styles.pointLabel}>{v}h</text>
        </g>
      ))}
      {days.map((d, i) => (
        <text key={d} x={toX(i)} y={h - 8} className={styles.xLabel}>{d}</text>
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((v) => (
        <text key={v} x={8} y={toY(v) + 4} className={styles.yLabel}>{v}</text>
      ))}
    </svg>
  );
};

/* ---------- PIE CHART with staged leader line ---------- */
const pieData = [
  { label: "Xuất sắc",  value: 3,  color: "#22c55e" },
  { label: "Tốt",        value: 25, color: "#3b82f6" },
  { label: "Khá",        value: 50, color: "#f59e0b" },
  { label: "Trung bình", value: 20, color: "#f97316" },
  { label: "Kém",        value: 2,  color: "#9ca3af" },
];

function polarToXY(cx:number, cy:number, r:number, angle:number){
  const a = (angle - 90) * Math.PI/180;
  return { x: cx + r*Math.cos(a), y: cy + r*Math.sin(a) };
}
const clamp = (v:number, min:number, max:number)=>Math.max(min, Math.min(max, v));

const PieChart = () => {
  const size = 340, cx = size/2, cy = size/2, r = 140;
  const total = pieData.reduce((s,d)=>s+d.value, 0);

  let startAngle = 0;
  const slices = pieData.map((d, i) => {
    const angle = (d.value/total)*360;
    const endAngle = startAngle + angle;

    // path miếng
    const p1 = polarToXY(cx, cy, r, startAngle);
    const p2 = polarToXY(cx, cy, r, endAngle);
    const largeArc = angle > 180 ? 1 : 0;
    const dPath = `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${r} ${r} 0 ${largeArc} 1 ${p2.x} ${p2.y} Z`;

    // explode vector
    const mid = startAngle + angle/2;
    const rad = (mid - 90) * Math.PI/180;
    const dx = Math.cos(rad) * 10;
    const dy = Math.sin(rad) * 10;

    // leader line + nhãn (clamp để KHÔNG vượt khung SVG)
    const rOuter = r + 10;
    const pEdge  = polarToXY(cx, cy, rOuter, mid);
    const bend   = 14;
    const pBend  = polarToXY(cx, cy, rOuter + bend, mid);
    const isRight = Math.cos(rad) >= 0;
    const horiz = 26;
    const endX  = clamp(pBend.x + (isRight ? horiz : -horiz), 12, size-12);
    const endY  = clamp(pBend.y, 12, size-12);
    const pEnd  = { x:endX, y:endY };

    const labelX = pEnd.x + (isRight ? 6 : -6);
    const anchor: "start"|"end" = isRight ? "start" : "end";

    startAngle = endAngle;

    return (
      <g key={i}
         className={styles.slice}
         style={{ ["--tx" as any]: `${dx}px`, ["--ty" as any]: `${dy}px` }}>
        <path d={dPath} fill={d.color} />
        {/* leader (ẩn mặc định, vẽ dần khi hover) */}
        <polyline
          className={styles.leader}
          pathLength={100}
          points={`${pEdge.x},${pEdge.y} ${pBend.x},${pBend.y} ${pEnd.x},${pEnd.y}`}
        />
        <text className={styles.leaderText}
              x={labelX} y={pEnd.y}
              textAnchor={anchor} dominantBaseline="middle">
          {d.label} — {d.value}%
        </text>
      </g>
    );
  });

  return (
    <div className={styles.donutWrap}>
      <svg width="100%" viewBox={`0 0 ${size} ${size}`} className={styles.pie}>
        {slices}
      </svg>
      {/* legend có thể giữ hoặc bỏ */}
      <ul className={styles.legend}>
        {pieData.map(s => (
          <li key={s.label}><i style={{background:s.color}}/>{s.label} <b>{s.value}%</b></li>
        ))}
      </ul>
    </div>
  );
};


/* ---------- TABLE COMPONENT ---------- */
const KPITable = () => (
  <div className={styles.tableWrap}>
    <table className={styles.table}>
      <thead>
        <tr>
          <th>Chi nhánh</th>
          <th>% Đúng hẹn</th>
          <th>TGXL TK</th>
          <th>TGXL BT</th>
          <th>% CLL2</th>
          <th>% CSAT 12</th>
          <th>NSLD</th>
          <th>% RM</th>
          <th>Tổng</th>
          <th>Xếp loại</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.branch}>
            <td className={styles.stickyCol}>{r.branch}</td>
            <td className={r.dungHen >= 95 ? styles.good : styles.neutral}>{r.dungHen.toFixed(2)}</td>
            <td>{r.tgxlTK.toFixed(2)}</td>
            <td>{r.tgxlBT.toFixed(2)}</td>
            <td>{r.cll2.toFixed(2)}</td>
            <td>{r.csat12.toFixed(2)}</td>
            <td>{r.nsld.toFixed(2)}</td>
            <td>{r.rm.toFixed(2)}</td>
            <td className={r.tong >= 85 ? styles.good : r.tong >= 75 ? styles.warn : styles.bad}>{r.tong.toFixed(1)}</td>
            <td><span className={styles.pill}>{r.xepLoai}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ---------- NAV ICON ---------- */
const NavIcon = ({ src, alt }: { src: string; alt: string }) => (
  <button className={styles.navBtn}>
    <Image src={src} alt={alt} width={24} height={24} className="icon" />
  </button>
);
const todayStr = new Date().toLocaleDateString("en-US", {
  weekday: "long", year: "numeric", month: "long", day: "numeric"
});

export default function HomePage() {
  return (
    <div className={styles.app}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.logo}><img src="/images/logoFPT.png" alt="FPT" /></div>
        <nav className={styles.nav}>
          <NavIcon src="/icons/home.png" alt="Home" />
          <NavIcon src="/icons/search.png" alt="Search" />
          <NavIcon src="/icons/mail.png" alt="Mail" />
          <NavIcon src="/icons/chart.png" alt="Chart" />
          <NavIcon src="/icons/settings.png" alt="Settings" />
        </nav>
        <div className={styles.bottomIcon}>
          <Image src="/icons/logout.png" alt="Log out" width={24} height={24} />
        </div>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        {/* TOP ROW: Chart (trái) + Hello mini (phải) */}
        <div className={styles.topRow}>
          <section className={`${styles.chartCard} ${styles.chartHero}`}>
            <header className={styles.chartHeader}>
              <div className={styles.cardTitle}>Your statistics</div>
              <div className={styles.dropdown}>Weekly ▾</div>
            </header>
            <ChartSVG />
          </section>

            <div className={styles.rightTopCol}>
<div className={styles.dateHeader}>{todayStr}</div>


    <section className={styles.helloMini}>
      <div>
        <h3>Hello Josh!</h3>
        <p>It’s good to see you again.</p>
      </div>
      <div className={styles.helloIcon}>
        <img src="/images/hello-avatar.png" className={styles.helloImg} alt="" />
      </div>
    </section>
  </div>
        </div>

        {/* BOTTOM ROW: Bảng KPI (trái) + Donut (phải) */}
        <div className={styles.bottomRow}>
          <section className={styles.metrics}>
            <header className={styles.cardHeader}>
              <div className={styles.cardTitle}>Bảng các chỉ số KPIs</div>
              <div className={styles.tabs}>
                <button className={`${styles.tab} ${styles.tabActive}`}>Tổng quan</button>
                <button className={styles.tab}>Theo khu vực</button>
                <button className={styles.tab}>Theo chi nhánh</button>
              </div>
            </header>
            <KPITable />
          </section>

          <section className={styles.donutCard}>
            <header className={styles.cardHeader}>
              <div className={styles.cardTitle}>Cơ cấu xếp loại</div>
              <div className={styles.dropdown}>Tháng 9-2025 ▾</div>
            </header>
            <PieChart />
          </section>
        </div>
      </main>
    </div>
  );
}
