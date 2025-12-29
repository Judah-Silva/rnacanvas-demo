import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <button style={{ borderRadius: '30px', backgroundColor: 'blue', padding: '15px 30px' }}>
        <a href="/canvas">Go to RNACanvas Sandbox</a>
      </button>
    </div>
  );
}
