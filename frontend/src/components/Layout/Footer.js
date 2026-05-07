import {useNavigate} from "react-router-dom";
import styles from "./Layout.module.css";

function Footer()
{
	const navigate = useNavigate();

	return (
		<footer className={styles.footer}>
			<p>© 2026 Bibliothéik</p>
			<p>-</p>
			<a href="https://localhost:8443/tos" className={styles.clickable} onClick={() => navigate("/tos")}>Terms of service</a>
			<p>-</p>
			<a href="https://localhost:8443/privacy" className={styles.clickable} onClick={() => navigate("/privacy")}>Privacy Policy</a>
		</footer>
	);
}

export default Footer;
