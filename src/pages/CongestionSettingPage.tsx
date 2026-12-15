import { useState } from "react";
import { image } from "../assets/icons";
import styles from "./CongestionSettingPage.module.css";
import BaseCardComponent from "../components/BaseCardComponent";
import GuideTextComponent from "../components/GuideTextComponent";
import TitleComponent from "../components/TitleComponent";
import FooterComponent from "../components/FooterComponent";
import IconComponent from "../components/IconComponent";
import ButtonBaseComponent from "../components/ButtonBaseComponent";

type TabType = "人数" | "割合";

export default function CongestionSettingPage() {
  const [activeTabs, setActiveTabs] = useState<Record<number, TabType>>({
    1: "人数",
    2: "人数",
    3: "人数",
  });

  const [isAvoidDefined, setIsAvoidDefined] = useState<Record<number, boolean>>(
    {},
  );

  const dummyFloors = [
    { id: 1, name: "1階_エントランス" },
    { id: 2, name: "2階_イベント会場" },
    { id: 3, name: "3階_休憩スペース" },
  ];

  return (
    <div className={styles.page}>
      {/*ページタイトル*/}
      <TitleComponent title="イベント新規作成" />

      {/*ガイドテキスト*/}
      <div className={styles.pageGuidText}>
        <GuideTextComponent text="４.混雑状況の定義をしてください" />
      </div>

      {dummyFloors.map((floor) => {
        const activeTab = activeTabs[floor.id] ?? "人数";
        const unit = activeTab === "人数" ? "人以下" : "％以下";

        const changeTab = (tab: TabType) => {
          setActiveTabs((prev) => ({
            ...prev,
            [floor.id]: tab,
          }));
        };

        const toggleAvoidDefinition = () => {
          setIsAvoidDefined((prev) => ({
            ...prev,
            [floor.id]: !prev[floor.id],
          }));
        };

        return (
          <div key={floor.id}>
            {/* フロア名 */}
            <div className={styles.floorCard}>
              <BaseCardComponent>
                <p className={styles.cardText}>{floor.name}</p>
              </BaseCardComponent>
            </div>

            {/*タブ*/}
            <div className={styles.tabs}>
              <button
                className={activeTab === "人数" ? styles.active : styles.tab}
                onClick={() => changeTab("人数")}
              >
                人数で定義
              </button>

              <button
                className={activeTab === "割合" ? styles.active : styles.tab}
                onClick={() => changeTab("割合")}
              >
                割合で定義
              </button>
            </div>

            {/* タブごとの表示内容 */}
            <div className={styles.tabContent}>
              <div className={styles.countContent}>
                {/* 割合で定義する場合のみ表示 */}
                {activeTab === "割合" && (
                  <div className={styles.maxCapacityContent}>
                    <p className={styles.congestionLabel}>フロアの最大人数</p>
                    <p className={styles.maxCapacityGuidText}>
                      フロア全体で何人まで収容できるか
                    </p>
                    <input type="number" className={styles.maxCapacityInput} />
                  </div>
                )}

                {/*人数で定義するUI*/}
                <div className={styles.recommended}>
                  <div className={styles.NowHeader}>
                    <div className={styles.NowTitle}>
                      <IconComponent
                        src={image.circle}
                        color="low"
                        size="small"
                      />
                      <p className={styles.congestionLabel}>今が狙い目</p>
                    </div>
                    <div className={styles.countInputContainer}>
                      <p className={styles.congestionLabel}>フロアの人数が</p>
                      <input
                        type="number"
                        className={styles.numberInput}
                        min="0"
                      />
                      <p className={styles.congestionLabel}>{unit}</p>
                    </div>
                  </div>
                </div>

                <p className={styles.guidText}>
                  「今が狙い目」の基準を超えた場合
                </p>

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
                      <input
                        type="number"
                        className={styles.numberInput}
                        min="0"
                      />
                      <p className={styles.congestionLabel}>{unit}</p>
                    </div>
                  </div>
                </div>

                <p className={styles.guidText}>
                  「混み始め」の基準を超えた場合
                </p>

                <div className={styles.avoidNow}>
                  <div className={styles.avoidNowHeader}>
                    <div className={styles.NowTitle}>
                      <IconComponent
                        src={image.close}
                        color="high"
                        size="small"
                      />
                      <p className={styles.congestionLabel}>今は避けよう</p>
                    </div>

                    <button
                      className={styles.definitionButton}
                      onClick={toggleAvoidDefinition}
                    >
                      {isAvoidDefined[floor.id] ? "定義しない" : "定義する"}
                    </button>
                  </div>

                  {isAvoidDefined[floor.id] && (
                    <div className={styles.NowHeader}>
                      <div className={styles.countInputContainer}>
                        <p className={styles.congestionLabel}>フロアの人数が</p>
                        <input
                          type="number"
                          className={styles.numberInput}
                          min="0"
                        />
                        <p className={styles.congestionLabel}>{unit}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className={styles.border} />
          </div>
        );
      })}

      <div className={styles.nextButton}>
        <ButtonBaseComponent fontSize={20} width={161}>
          イベント追加
        </ButtonBaseComponent>
      </div>

      <FooterComponent />
    </div>
  );
}
