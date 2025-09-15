
'use client';

import Aurora from '@/components/Aurora';
import styles2 from './landing.module.css';
import Image from "next/image";
import Link from "next/link";

export default function Home() {
    return (
        <main
            style={{
                position: 'relative',
                minHeight: '100dvh',
                width: '100%',
                overflow: 'hidden',
            }}
        >
            {/* Aurora phủ toàn màn */}
            <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                <Aurora
                    colorStops={['#FF7A1A', '#2563EB', '#10B981']}
                    blend={0.32}          // giảm "bệt" sáng
                    amplitude={0.8}      // sóng dịu hơn
                    speed={1}
                />
            </div>

            {/* Vignette/gradient làm nền sâu hơn, không che nội dung */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 1,
                    pointerEvents: 'none',
                    background:
                        'radial-gradient(120% 70% at 50% -10%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.55) 75%), linear-gradient(to bottom, rgba(0,0,0,0.18), rgba(0,0,0,0.55))',
                }}
            />

            {/* Nội dung giữa màn */}
            {/* Nội dung (navbar + hero) */}
            <div className={styles2.wrap}>
                <div className={styles2.container}>
                    <nav className={styles2.nav}>
                        <Link href="/" className={styles2.logo} aria-label="Home">
                            <Image
                                src="/images/logoFPT.png"
                                alt="FPT"
                                width={160}                 // có thể chỉnh
                                height={40}                 // có thể chỉnh
                                className={styles2.logoImg} // style chiều cao linh hoạt
                                priority
                            />
                        </Link>


                        <div className={styles2.navLinks}>
                            <a href="#">Home</a>
                            <a href="#">QTV</a>
                            <a href="#">GIAM SAT</a>
                            <a href="#">Support</a>
                        </div>

                        <div className={styles2.navSpacer} />

                        {/* CTA phải */}
                        <a className={`${styles2.btn} ${styles2.btnOrange}`} href="/login">Login / Register</a>
                        {/* <a className={`${styles2.btn} ${styles2.btnGhost}`} href="#start">Bắt đầu công việc</a> */}
                    </nav>
                </div>

                <section className={`${styles2.hero} ${styles2.container}`}>
                    <p className={styles2.kicker}>Our Capital, Your <span className={styles2.accent}>Success</span></p>

                    <h1 className={styles2.title}>
                        <span>FTC-Huấn Luyện Kĩ Thuật</span><br />
                    </h1>

                    {/* <div className={styles2.chips}>
                        <span className={styles2.chip}>The Lab™ Native platform</span>
                        <span className={styles2.chip}>Fast progress</span>
                        <span className={styles2.chip}>No time limit Prop firm</span>
                        <span className={styles2.chip}>Unique programs</span>
                    </div> */}

                    <div className={styles2.ctaRow}>
                        <a className={`${styles2.btn} ${styles2.btnOrange} ${styles2.btnLg}`} href="#start">
                            Start a challenge <span className={styles2.iconCircle}>→</span>
                        </a>
                        <a className={`${styles2.btn} ${styles2.btnGhost} ${styles2.btnLg}`} href="#trial">
                            Free trial
                        </a>
                    </div>
                </section>
            </div>

        </main>


    );
}
