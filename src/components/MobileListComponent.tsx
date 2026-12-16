import styles from "./MobileListComponent.module.css";

type Props = {
  deviceId: string;
  charging: string;
  linkedSection: string;
};

export default function MobileListComponent({
  deviceId,
  charging,
  linkedSection,
}: Props) {
  return (
    <div className={styles.rentalHistoryList}>
      <div className={styles.rentalHistory}>
        <p>{deviceId}</p>
        <p
          className={
            Number(charging.replace("%", "")) <= 20
              ? styles.lowBattery
              : styles.charging
          }
        >
          {charging}
        </p>
        <p className={styles.linkedSection}>{linkedSection}</p>
        <button className={styles.changeButton}>変更</button>
      </div>
      <div className={styles.border} />
    </div>
  );
}
