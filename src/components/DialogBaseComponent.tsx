import type { ReactNode } from "react";
import styles from "./DialogBaseComponent.module.css";
import { image } from "../assets/icons";
import IconComponent from "./IconComponent";

// ダイアログの表示サイズ・閉じる処理・中身を受け取るProps
type Props = {
  width?: string;
  height?: string;
  onClose?: () => void;
  /** ダイアログ内に表示する内容 */
  children?: ReactNode;
};

// ダイアログの共通レイアウトを提供するコンポーネント
export default function DialogBaseComponent({
  width = "500px",
  height = "300px",
  onClose,
  children,
}: Props) {
  return (
    <>
      {/* 画面全体を覆う背景。ダイアログを画面中央に配置する */}
      <div className={styles.dialogOverlay}>
        {/* ダイアログ本体。Propsで幅と高さを変更できる */}
        <div
          className={styles.dialogBase}
          style={{ width: width, height: height }}
        >
          {/* ダイアログ右上に配置する閉じるボタン */}
          <div className={styles.closeButton}>
            <IconComponent
              src={image.close}
              color="gray"
              size="small"
              onClick={onClose ?? (() => {})}
              aria-label="閉じる"
            />
          </div>
          {children}
        </div>
      </div>
    </>
  );
}
