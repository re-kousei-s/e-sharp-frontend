import styles from "./ListBaseComponent.module.css";

type Props = {
  titles: string[];
  children: React.ReactNode;
};

export default function ListBaseComponent({
  titles,
  children,
}: Props) {
  return (
    <>
      <div>
        <div className={styles.listBase}>
          <div className={styles.listTitle}>
            <div
              className={styles.listHeader}
            >
              {titles.map((title, index) => (
                <p key={index}>{title}</p>
              ))}
              <span />
            </div>
            <div className={styles.border} />
          </div>
          {children}
        </div>
      </div>
    </>
  );
}
