import { useState } from "react";
import { image } from "../assets/icons";
import styles from "./CongestionSettingPage.module.css";
import BaseCardComponent from "../components/BaseCardComponent";
import GuideTextComponent from "../components/GuideTextComponent";
import TitleComponent from "../components/TitleComponent";
import FooterComponent from "../components/FooterComponent";
import IconComponent from "../components/IconComponent";
import ButtonBaseComponent from "../components/ButtonBaseComponent";

export default function CongestionSettingPage() {
  const [activeTab, setActiveTab] = useState<"人数" | "割合">("人数");

  return (
    <div className={styles.page}>
      {/*ページタイトル*/}
      <TitleComponent title="イベント新規作成" />

      {/*ガイドテキスト*/}
      <div className={styles.pageGuidText}>
        <GuideTextComponent text="４.混雑状況の定義をしてください" />
      </div>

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
          <div className={styles.countContent}>
            {/*人数で定義するUI*/}
            <div className={styles.recommended}>
              <div className={styles.NowHeader}>
                <div className={styles.NowTitle}>
                  <IconComponent src={image.circle} color="low" size="small" />
                  <p className={styles.congestionLabel}>今が狙い目</p>
                </div>
                <div className={styles.countInputContainer}>
                  <p className={styles.congestionLabel}>フロアの人数が</p>
                  <input type="number" className={styles.numberInput} min="0" />
                  <p className={styles.congestionLabel}>人以下</p>
                </div>
              </div>
            </div>

            <p className={styles.guidText}>「今が狙い目」の基準を超えた場合</p>

            <div className={styles.gettingCrowded}>
              <div className={styles.NowHeader}>
                <div className={styles.NowTitle}>
                  <IconComponent
                    src={image.triangle}
                    color="moderate"
                    size="small"
                  />
                  <p className={styles.congestionLabel}>混み始め</p>
                </div>
                <div className={styles.countInputContainer}>
                  <p className={styles.congestionLabel}>フロアの人数が</p>
                  <input type="number" className={styles.numberInput} min="0" />
                  <p className={styles.congestionLabel}>人以下</p>
                </div>
              </div>
            </div>

            <p className={styles.guidText}>「混み始め」の基準を超えた場合</p>

            <div className={styles.avoidNow}>
              <div className={styles.avoidNowHeader}>
                <div className={styles.NowTitle}>
                  <IconComponent src={image.close} color="high" size="small" />
                  <p className={styles.congestionLabel}>今は避けよう</p>
                </div>
                <div className={styles.definitionButtonContainer}>
                  <button className={styles.definitionButton}>定義する</button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.percentageContent}>
            {/*割合で定義するUI*/}
            <div className={styles.maxCapacityContent}>
              <p className={styles.congestionLabel}>フロアの最大人数</p>
              <p className={styles.maxCapacityGuidText}>
                フロア全体で何人まで収容できるか
              </p>
              <input type="number" className={styles.maxCapacityInput} />
            </div>
            <div className={styles.recommended}>
              <div className={styles.NowHeader}>
                <div className={styles.NowTitle}>
                  <IconComponent src={image.circle} color="low" size="small" />
                  <p className={styles.congestionLabel}>今が狙い目</p>
                </div>
                <div className={styles.countInputContainer}>
                  <p className={styles.congestionLabel}>フロアの人数が</p>
                  <input type="number" className={styles.numberInput} min="0" />
                  <p className={styles.congestionLabel}>％以下</p>
                </div>
              </div>
            </div>

            <p className={styles.guidText}>「今が狙い目」の基準を超えた場合</p>

            <div className={styles.gettingCrowded}>
              <div className={styles.NowHeader}>
                <div className={styles.NowTitle}>
                  <IconComponent
                    src={image.triangle}
                    color="moderate"
                    size="small"
                  />
                  <p className={styles.congestionLabel}>混み始め</p>
                </div>
                <div className={styles.countInputContainer}>
                  <p className={styles.congestionLabel}>フロアの人数が</p>
                  <input type="number" className={styles.numberInput} min="0" />
                  <p className={styles.congestionLabel}>％以下</p>
                </div>
              </div>
            </div>

            <p className={styles.guidText}>「混み始め」の基準を超えた場合</p>

            <div className={styles.avoidNow}>
              <div className={styles.avoidNowHeader}>
                <div className={styles.NowTitle}>
                  <IconComponent src={image.close} color="high" size="small" />
                  <p className={styles.congestionLabel}>今は避けよう</p>
                </div>
                <div className={styles.definitionButtonContainer}>
                  <button className={styles.definitionButton}>定義する</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className={styles.border} />

      <div className={styles.nextButton}>
        <ButtonBaseComponent fontSize={20} width={161}>
          イベント追加
        </ButtonBaseComponent>
      </div>

      <FooterComponent />
    </div>
  );
}
