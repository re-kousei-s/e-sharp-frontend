import { useState } from "react";
import styles from "./CongestionSettingPage.module.css";
import BaseCardComponent from "../components/BaseCardComponent";
import GuideTextComponent from "../components/GuideTextComponent";
import TitleComponent from "../components/TitleComponent";
import FooterComponent from "../components/FooterComponent";

export default function CongestionSettingPage() {
  const [activeTab, setActiveTab] = useState<"人数" | "割合">("人数");

  return (
    <div className={styles.page}>
      {/*ページタイトル*/}
      <TitleComponent title="イベント新規作成" />

      {/*ガイドテキスト*/}
      <GuideTextComponent text="４.混雑状況の定義をしてください" />

      {/* フロア名 */}
      <div className={styles.floorCard}>
        <BaseCardComponent>
          <p className={styles.cardText}>1階_エントランス</p>
        </BaseCardComponent>
      </div>

      {/*タブ*/}
      <div className={styles.tabs}>
        <button
          className={activeTab === "人数" ? styles.active : styles.tab}
          onClick={() => setActiveTab("人数")}
        >
          人数で定義
        </button>

        <button
          className={activeTab === "割合" ? styles.active : styles.tab}
          onClick={() => setActiveTab("割合")}
        >
          割合で定義
        </button>
      </div>

      {/* タブごとの表示内容 */}
      <div className={styles.tabContent}>
        {activeTab === "人数" ? (
          <div>人数で定義するUI</div>
        ) : (
          <div>割合で定義するUI</div>
        )}
      </div>
      
      <FooterComponent />
    </div>
  );
}
