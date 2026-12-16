// import { useState } from "react";
import { image } from "../assets/icons";
import styles from "./DeviceListPage.module.css";
import TitleComponent from "../components/TitleComponent";
import FooterComponent from "../components/FooterComponent";
import ListBaseComponent from "../components/ListBaseComponent";
import MobileListComponent from "../components/MobileListComponent";
// import IconComponent from "../components/IconComponent";

export default function DeviceListPage() {
  const eventList = [
    {
      id: 1,
      eventName: "E展",
      devices: [
        {
          deviceId: "g474h2",
          charging: "90%",
          linkedSection: "1階_エントランス",
        },
        {
          deviceId: "a123b4",
          charging: "80%",
          linkedSection: "2階_イベント会場",
        },
      ],
    },
    {
      id: 2,
      eventName: "文化祭",
      devices: [
        {
          deviceId: "b567c8",
          charging: "20%",
          linkedSection: "未設定",
        },
        {
          deviceId: "c901d2",
          charging: "90%",
          linkedSection: "未設定",
        },
      ],
    },
    {
      id: 3,
      eventName: "体育祭",
      devices: [
        {
          deviceId: "d345e6",
          charging: "60%",
          linkedSection: "グラウンド",
        },
      ],
    },
    {
      id: 4,
      eventName: "E展",
      devices: [
        {
          deviceId: "g474h2",
          charging: "90%",
          linkedSection: "1階_エントランス",
        },
        {
          deviceId: "a123b4",
          charging: "80%",
          linkedSection: "2階_イベント会場",
        },
      ],
    },
    {
      id: 5,
      eventName: "E展",
      devices: [
        {
          deviceId: "g474h2",
          charging: "90%",
          linkedSection: "1階_エントランス",
        },
        {
          deviceId: "a123b4",
          charging: "80%",
          linkedSection: "2階_イベント会場",
        },
      ],
    },
    {
      id: 6,
      eventName: "E展",
      devices: [
        {
          deviceId: "g474h2",
          charging: "90%",
          linkedSection: "1階_エントランス",
        },
        {
          deviceId: "a123b4",
          charging: "80%",
          linkedSection: "2階_イベント会場",
        },
      ],
    },
  ];

  return (
    <div className={styles.page}>
      <TitleComponent title="端末一覧" />
      <div className={styles.eventList}>
        {eventList.map((event) => (
          <div key={event.id} className={styles.eventContent}>
            <p className={styles.eventName}>{event.eventName}</p>
            <ListBaseComponent titles={["端末名", "充電状況", "紐付け箇所"]}>
              {event.devices.map((device) => (
                <MobileListComponent
                  key={device.deviceId}
                  deviceId={device.deviceId}
                  charging={device.charging}
                  linkedSection={device.linkedSection}
                />
              ))}
            </ListBaseComponent>
          </div>
        ))}
      </div>

      {/*端末追加用QR*/}
      <div className={styles.qrFixedArea}>
        <div className={styles.qrCodeContainer}>
          <div className={styles.qrTitleContent}>
            <p className={styles.qrTitle}>端末追加用QR</p>
            <p className={styles.qrDescription}>
              個人端末をご利用の場合も、
              <br /> こちらのQRコードを読み取ってください
            </p>
          </div>
          <img src={image.qr} className={styles.qrCode} alt="QRコード" />
        </div>
      </div>

      <FooterComponent />
    </div>
  );
}
