import Link from "next/link"
import styles from "./Header.module.css"


const Header = () => {
    return (
        <header>

            <nav className={styles.navbar}>
                <h1>NexaBlog</h1>
                <Link href="/">Inicio</Link>
                <Link href="/artigos">Artigos</Link>
            </nav>
        </header>
    )
}
export default Header