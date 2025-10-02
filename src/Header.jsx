import styles from "./Header.module.css"

export default function Header() {
    return (
        <header className={styles.header}>
            <a className={styles.logo} href="#"> &lt;nitesh /&gt; </a>
            <div className={styles.linkContainer}>
                <a href="#" className={styles.links}>About</a>
                <a href="#" className={styles.links}>Works</a>
                <a href="#" className={styles.links}>Services</a>
                <a href="#" className={styles.links}>Contact</a>
            </div>

            <div className={styles.socialLinks}>
                <button className={styles.btns}><i class="fa-brands fa-github"></i> Github</button>
                <button className={styles.btns}><i class="fa-solid fa-code"></i> Leetcode</button>
            </div>
        </header>
    )
}