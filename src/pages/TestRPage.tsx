import { useState } from "react";
import DialogBaseComponent from "../components/DialogBaseComponent";
import ListBaseComponent from "../components/ListBaseComponent";
import RentalHistoryComponent from "../components/RentalHistoryComponent";
import MobileListComponent from "../components/MobileListComponent";
import SettingOptionComponent from "../components/SettingOptionComponent";
import FormItemComponent from "../components/FormItemComponent";

export default function TestRPage() {
  const [isOpen, setIsOpen] = useState(true);

  const rentalHistoryList = [
    {
      deviceId: "g474h2",
      status: "貸与中",
      returnDate: "2026/10/10",
    },
    {
      deviceId: "a123b4",
      status: "貸与中",
      returnDate: "2026/10/15",
    },
    {
      deviceId: "b567c8",
      status: "返却済み",
      returnDate: "2026/09/10",
    },
    {
      deviceId: "c901d2",
      status: "返却済み",
      returnDate: "2026/09/15",
    },
  ] as const;

  const [permission, setPermission] = useState<"許可する" | "許可しない">(
    "許可する",
  );

  const [deviceName, setDeviceName] = useState("");

  return (
    <>
      {/*コンポーネント試しおき*/}
      {isOpen && (
        <DialogBaseComponent
          width="287px"
          height="233px"
          onClose={() => setIsOpen(false)}
        />
      )}
      <ListBaseComponent titles={["端末ID", "貸出状況", "返却期限"]}>
        {rentalHistoryList.map((item, index) => {
          const isFirstReturned =
            item.status === "返却済み" &&
            (index === 0 || rentalHistoryList[index - 1].status !== "返却済み");

          return (
            <RentalHistoryComponent
              key={item.deviceId}
              deviceId={item.deviceId}
              status={item.status}
              returnDate={item.returnDate}
              isFirstReturned={isFirstReturned}
            />
          );
        })}
      </ListBaseComponent>

      <MobileListComponent
        deviceId="c901d2"
        charging="70%"
        linkedSection="1階_エントランス"
      />

      <SettingOptionComponent
        settingText="イベント開始・停止"
        permission={permission}
        onPermissionChange={setPermission}
      />

      <FormItemComponent
        label="宛先名"
        isRequired={true}
        value={deviceName}
        onChange={setDeviceName}
        placeholder="ECC太郎"
      />
    </>
  );
}
