import styles from "./FormItemComponent.module.css";

type Props = {
  label: string;
  isRequired?: boolean;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function FormItemComponent({
  label,
  isRequired = false,
  value,
  onChange,
  placeholder = "",
}: Props) {
  return (
    <div className={styles.form}>
      <div className={styles.formLabel}>
        <p>{label}</p>
        {isRequired && <span className={styles.required}>必須</span>}
      </div>

      <input
        className={styles.input}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
