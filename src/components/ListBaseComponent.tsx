import styles from "./ListBaseComponent.module.css";

export default function ListBaseComponent() {
  return (
    <>
      <div>
        <div className={styles.listBase}>
          <div className={styles.listTitle}>
            <div className={styles.listHeader}>
              <p>端末ID</p>
              <p>貸出状況</p>
              <p>返却期限</p>
            </div>
            <div className={styles.border} />
          </div>
        </div>
      </div>
    </>
  );
}
