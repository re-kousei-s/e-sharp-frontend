import { useState } from "react";
import { image } from "../assets/icons";
import GuideTextComponent from "../components/GuideTextComponent";
import NameInputComponent from "../components/NameInputComponent";
import TitleComponent from "../components/TitleComponent";
import ButtonBaseComponent from "../components/ButtonBaseComponent";
import IconComponent from "../components/IconComponent";
import styles from "../styles/EventCreatePage.module.css";
import FooterMenuComponent from "../components/FooterMenuComponent";
import FooterMenuItemComponent from "../components/FooterMenuItemComponent";

export default function EventCreatePage() {
  const [eventName, setEventName] = useState("");

  const [floors, setFloors] = useState<{ id: number; name: string }[]>([]);
  return (
    <>
      <div className={styles.page}>
        <div className={styles.content}>
          {/*ページタイトル*/}
          <TitleComponent title="イベント新規作成" />

          {/*ガイドテキスト*/}
          <div className={styles.guid}>
            <GuideTextComponent text="１.イベント名を入力してください（アイコン画像）" />
          </div>

          {/*フロア追加*/}
          <NameInputComponent
            target="event"
            value={eventName}
            onChange={(e) => setEventName(e.target.value)}
          />

          {/*ガイドテキスト*/}
          <div className={styles.guid}>
            <GuideTextComponent text="２.フロアを追加してください" />
          </div>

          {/*フロア追加ボタン*/}
          <div className={styles.floorAddButton}>
            <ButtonBaseComponent
              onClick={() => {
                setFloors((prev) => [...prev, { id: Date.now(), name: "" }]);
              }}
            >
              <IconComponent src={image.add} color="white" size="medium" />
              フロア追加
            </ButtonBaseComponent>
          </div>

          <div className={styles.border} />

          {/*ガイドテキスト*/}
          <div className={styles.guid}>
            <GuideTextComponent text="３.階層/ブース名を入力してください" />
          </div>

          {/*新規フロア*/}
          {floors.map((floor) => (
            <div className={styles.newFloors}>
              <NameInputComponent
                key={floor.id}
                target="floor"
                value={floor.name}
                onChange={(e) => {
                  setFloors((prev) =>
                    prev.map((item) =>
                      item.id === floor.id
                        ? { ...item, name: e.target.value }
                        : item,
                    ),
                  );
                }}
                onCancel={() => {
                  setFloors((prev) =>
                    prev.filter((item) => item.id !== floor.id),
                  );
                }}
              />
            </div>
          ))}

          <div className={styles.nextButton}>
            <ButtonBaseComponent fontSize={20}>
              混雑状況の定義
            </ButtonBaseComponent>
          </div>

          <FooterMenuComponent>
            <FooterMenuItemComponent src={image.rental} label="レンタル" />
            <FooterMenuItemComponent
              src={image.event}
              label="イベント"
              selected
            />
            <FooterMenuItemComponent src={image.mobile} label="端末一覧" />
          </FooterMenuComponent>
        </div>
      </div>
    </>
  );
}
