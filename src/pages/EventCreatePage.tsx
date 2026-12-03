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

  return (
    <>
      {/*ページタイトル*/}
      <TitleComponent title="イベント新規作成" />

      {/*ガイドテキスト*/}
      <GuideTextComponent text="１.イベント名を入力してください（アイコン画像）" />

      <NameInputComponent
        target="event"
        value={eventName}
        onChange={(e) => setEventName(e.target.value)}
      />

      {/*ガイドテキスト*/}
      <GuideTextComponent text="２.フロアを追加してください" />

      {/*フロア追加ボタン*/}
      <ButtonBaseComponent>
        <IconComponent src={image.add} color="white" size="medium" />
        フロア追加
      </ButtonBaseComponent>

      <div className={styles.border} />

      {/*ガイドテキスト*/}
      <GuideTextComponent text="３.階層/ブース名を入力してください" />

      <ButtonBaseComponent fontSize={20}>混雑状況の定義</ButtonBaseComponent>

      <FooterMenuComponent>
        <FooterMenuItemComponent src={image.rental} label="レンタル" />
        <FooterMenuItemComponent src={image.event} label="イベント" selected/>
        <FooterMenuItemComponent src={image.mobile} label="端末一覧" />
      </FooterMenuComponent>
    </>
  );
}
