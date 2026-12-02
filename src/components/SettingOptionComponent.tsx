import styles from "./SettingOptionComponent.module.css";
import { image } from "../assets/icons";
import IconComponent from "./IconComponent";

type Props = {
  settingText: string;
  permission: "許可する" | "許可しない";
  onPermissionChange: (value: "許可する" | "許可しない") => void;
};

export default function SettingOptionComponent({
  settingText,
  permission,
  onPermissionChange,
}: Props) {
  return (
    <div className={styles.settingOption}>
      <p className={styles.settingText}>{settingText}</p>

      <div className={styles.settingActions}>
        <select
          className={styles.permission}
          value={permission}
          onChange={(e) =>
            onPermissionChange(e.target.value as "許可する" | "許可しない")
          }
          onClick={() => console.log("クリックされた！")}
        >
          <option value="許可する">許可する</option>
          <option value="許可しない">許可しない</option>
        </select>
        <IconComponent src={image.expand} color="gray" size={15} />
      </div>
    </div>
  );
}
