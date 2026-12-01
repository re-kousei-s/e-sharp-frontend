import styles from "./RentalHistoryComponent.module.css";

type Props = {
  deviceId: string;
  status: "貸与中" | "返却済み";
  returnDate: string;
  isFirstReturned?: boolean;
};

export default function RentalHistoryComponent({
  deviceId,
  status,
  returnDate,
  isFirstReturned = false,
}: Props) {
  return (
    <div className={styles.rentalHistoryList}>
      <div className={styles.rentalHistory}>
        <p>{deviceId}</p>
        <p className={status === "貸与中" ? styles.active : styles.returned}>
          {status}
        </p>
        <p className={status === "貸与中" ? styles.active : styles.returned}>
          {returnDate}
        </p>
      </div>
      <div
        className={`${styles.border} ${
          isFirstReturned ? styles.firstReturnedBorder : ""
        }`}
      />
    </div>
  );
}
