import hero from "./assets/me-hero-section.jpg"
import styles from "./Home.module.css"
export default function Home(){
    return (
        <>
            <h1 className={styles.myName}>Nitesh Kumar</h1>
        <main className={styles.heroSection}>
            <div className={styles.whoamiSection}>
                <h1>Building scalable backend with <span className={styles.technology}><i class="fa-brands fa-node-js"></i></span> </h1>

                <code className={styles.whoamiText}> <span className={styles.computerName}>nitesh@Ubuntu:</span><span className={styles.computerPath}>~/Desktop$</span> <span className={styles.computerCommand}>whoami</span></code>


                <p className={styles.myRole}>a “ Programmer & Network Administrator "</p>

                <div className={styles.contactWithMe}>
                    <input type="email" name="email" id="email" placeholder="email address" />
                    <button>connect with me</button>
                </div>
            </div>

            <div className={styles.imageContainer}>
                <img src={hero} alt="whoami" />
            </div>

            </main>
        </>
    )
}