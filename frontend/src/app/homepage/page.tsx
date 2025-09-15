// HomePage.tsx
import React from "react";
import styles from "./HomePage.module.css";

type Course = {
    id: number;
    icon: React.ReactNode;
    title: string;
    by: string;
    duration: string;
    rating: string;
};

const Icon = {
    Home: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M3 11.5 12 4l9 7.5V20a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2v-8.5Z" fill="#fff" />
        </svg>
    ),
    Search: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="#fff" strokeWidth="2" />
            <path d="m20 20-3.5-3.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
    ),
    Mail: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="5" width="18" height="14" rx="3" stroke="#fff" strokeWidth="2" />
            <path d="M4 7.5 12 12l8-4.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
    ),
    Chart: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M4 20V4" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <path d="M4 20h16" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <path d="M7 14l3-4 4 3 3-6 3 2" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
    ),
    Settings: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm9 4a7 7 0 0 0-.1-1l2.1-1.6-2-3.5-2.6 1a7 7 0 0 0-1.7-1l-.3-2.8H9.6l-.3 2.8a7 7 0 0 0-1.7 1l-2.6-1-2 3.5L5 11a7 7 0 0 0 0 2l-2.1 1.6 2 3.5 2.6-1a7 7 0 0 0 1.7 1l.3 2.8h4.8l.3-2.8a7 7 0 0 0 1.7-1l2.6 1 2-3.5L20.9 13a7 7 0 0 0 .1-1Z" fill="#fff" />
        </svg>
    ),
    ArrowLeft: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="11" stroke="currentColor" />
            <path d="M13.5 8.5 10 12l3.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    ArrowRight: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="11" stroke="currentColor" />
            <path d="M10.5 8.5 14 12l-3.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    BookOpen: () => (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path d="M3 5.5A3.5 3.5 0 0 1 6.5 2H12v17H6.5A3.5 3.5 0 0 0 3 22V5.5Z" stroke="currentColor" strokeWidth="2" />
            <path d="M21 5.5A3.5 3.5 0 0 0 17.5 2H12v17h5.5A3.5 3.5 0 0 1 21 22V5.5Z" stroke="currentColor" strokeWidth="2" />
        </svg>
    ),
};

const CourseDot = ({ bg }: { bg: string }) => (
    <span className={styles.courseDot} style={{ background: bg }} />
);

const courses: Course[] = [
    { id: 1, icon: <CourseDot bg="#66D2FF" />, title: "Learn Figma", by: "by Christopher Morgan", duration: "6h 30min", rating: "4.9" },
    { id: 2, icon: <CourseDot bg="#A3E635" />, title: "Analog photography", by: "by Gordon Norman", duration: "3h 15min", rating: "4.7" },
    { id: 3, icon: <CourseDot bg="#F472B6" />, title: "Master Instagram", by: "by Sophie Gill", duration: "7h 00min", rating: "4.6" },
    { id: 4, icon: <CourseDot bg="#F59E0B" />, title: "Basics of drawing", by: "by Jean Tate", duration: "1h 40min", rating: "4.8" },
    { id: 5, icon: <CourseDot bg="#60A5FA" />, title: "Photoshop – Essence", by: "by David Green", duration: "5h 35min", rating: "4.5" },
];

const SearchBox = () => (
    <div className={styles.search}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className={styles.searchIcon}>
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input placeholder="Search…" />
    </div>
);

const StatCard = ({ value, label }: { value: string; label: string }) => (
    <div className={styles.statCard}>
        <div className={styles.statValue}>{value}</div>
        <div className={styles.statLabel}>{label}</div>
    </div>
);

const ChartSVG = () => {
    // points in "hours": 1.5, 2.4, 1, 1.3, 4, 2.8, 2
    const hours = [1.5, 2.4, 1, 1.3, 4, 2.8, 2];
    const maxY = 6;
    const w = 520;
    const h = 220;
    const pad = 32;
    const stepX = (w - pad * 2) / (hours.length - 1);
    const toY = (v: number) => h - pad - (v / maxY) * (h - pad * 2);
    const toX = (i: number) => pad + i * stepX;

    const pathD = hours.map((v, i) => `${i ? "L" : "M"} ${toX(i)} ${toY(v)}`).join(" ");
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    return (
        <svg width="100%" viewBox={`0 0 ${w} ${h}`} className={styles.chart}>
            {/* grid */}
            {[0, 1, 2, 3, 4, 5, 6].map((y) => {
                const Y = toY(y);
                return <line key={y} x1={pad} y1={Y} x2={w - pad} y2={Y} className={styles.grid} />;
            })}
            {/* axes */}
            <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} className={styles.axis} />
            <line x1={pad} y1={pad} x2={pad} y2={h - pad} className={styles.axis} />
            {/* path */}
            <path d={pathD} className={styles.line} />
            {/* points + labels */}
            {hours.map((v, i) => (
                <g key={i}>
                    <circle cx={toX(i)} cy={toY(v)} r="5" className={styles.point} />
                    <text x={toX(i)} y={toY(v) - 10} className={styles.pointLabel}>{v}h</text>
                </g>
            ))}
            {/* x labels */}
            {days.map((d, i) => (
                <text key={d} x={toX(i)} y={h - 8} className={styles.xLabel}>{d}</text>
            ))}
            {/* y labels */}
            {[0, 1, 2, 3, 4, 5, 6].map((v) => (
                <text key={v} x={8} y={toY(v) + 4} className={styles.yLabel}>{v}</text>
            ))}
        </svg>
    );
};

const CourseItem = ({ c }: { c: Course }) => (
    <div className={styles.courseItem}>
        <div className={styles.courseLeft}>
            {c.icon}
            <div className={styles.courseMeta}>
                <div className={styles.courseTitle}>{c.title}</div>
                <div className={styles.courseBy}>{c.by}</div>
            </div>
        </div>
        <div className={styles.courseInfo}>
            <span>{c.duration}</span>
            <span>★ {c.rating}</span>
            <button className={styles.viewBtn}>View course</button>
        </div>
    </div>
);

export default function HomePage() {
    return (
        <div className={styles.app}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    <img src="/images/logoFPT.png" alt="FPT" />
                </div>
                <nav className={styles.nav}>
                    <button className={styles.navBtn}><Icon.Home /></button>
                    <button className={styles.navBtn}><Icon.Search /></button>
                    <button className={styles.navBtn}><Icon.Mail /></button>
                    <button className={styles.navBtn}><Icon.Chart /></button>
                    <button className={styles.navBtn}><Icon.Settings /></button>
                </nav>
                <div className={styles.bottomIcon}>
                    <span className={styles.logoutIcon} aria-hidden="true"></span>
                </div>

            </aside>

            {/* Main */}
            <main className={styles.main}>
                {/* Top row */}
                <div className={styles.topRow}>
                    {/* Welcome card */}
                    <section className={styles.welcome}>
                        <div className={styles.welcomeLeft}>
                            <h2>Hello Josh!</h2>
                            <p>It’s good to see you again.</p>
                            <div className={styles.welcomeActions}>
                                <button className={styles.primaryBtn}>Continue</button>
                                <button className={styles.circleBtn}><Icon.ArrowLeft /></button>
                                <button className={styles.circleBtn}><Icon.ArrowRight /></button>
                            </div>
                        </div>
                        <div className={styles.welcomeAvatar}>
                            {/* simple avatar illustration */}
                            <svg width="140" height="120" viewBox="0 0 140 120" fill="none">
                                <circle cx="70" cy="38" r="24" stroke="#0F0F10" strokeWidth="4" />
                                <rect x="42" y="64" width="56" height="44" rx="12" stroke="#0F0F10" strokeWidth="4" />
                                <path d="M54 28c4-6 12-10 20-10" stroke="#0F0F10" strokeWidth="4" strokeLinecap="round" />
                                <circle cx="60" cy="40" r="3" fill="#0F0F10" />
                                <circle cx="80" cy="40" r="3" fill="#0F0F10" />
                                <path d="M62 50c6 4 10 4 16 0" stroke="#0F0F10" strokeWidth="3" strokeLinecap="round" />
                            </svg>
                        </div>
                    </section>

                    {/* Right box: search + stats */}
                    <section className={styles.rightTop}>
                        <SearchBox />
                        <div className={styles.statsRow}>
                            <StatCard value="11" label="Courses completed" />
                            <StatCard value="4" label="Courses in progress" />
                        </div>
                    </section>
                </div>

                {/* Bottom row */}
                <div className={styles.bottomRow}>
                    {/* Courses */}
                    <section className={styles.courses}>
                        <header className={styles.cardHeader}>
                            <div className={styles.cardTitle}>Courses</div>
                            <div className={styles.tabs}>
                                <button className={`${styles.tab} ${styles.tabActive}`}>All Courses</button>
                                <button className={styles.tab}>The Newest</button>
                                <button className={styles.tab}>Top Rated</button>
                                <button className={styles.tab}>Most Popular</button>
                            </div>
                        </header>
                        <div className={styles.courseList}>
                            {courses.map((c) => <CourseItem key={c.id} c={c} />)}
                        </div>
                    </section>

                    {/* Right column: chart + premium */}
                    <section className={styles.rightCol}>
                        <div className={styles.chartCard}>
                            <header className={styles.chartHeader}>
                                <div className={styles.cardTitle}>Your statistics</div>
                                <div className={styles.dropdown}>Weekly ▾</div>
                            </header>
                            <ChartSVG />
                        </div>

                        <div className={styles.premium}>
                            <div className={styles.premiumLeft}>
                                <div className={styles.premiumTitle}>Learn even more!</div>
                                <div className={styles.premiumText}>
                                    Unlock premium features<br /> only for $9.99 per month.
                                </div>
                                <button className={styles.primaryBtn}>Go Premium</button>
                            </div>
                            <div className={styles.premiumIcon}><Icon.BookOpen /></div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
