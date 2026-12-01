import { useState } from "react";
import DialogBaseComponent from "../components/DialogBaseComponent";
import ListBaseComponent from "../components/ListBaseComponent";

export default function TestRPage() {
    const [isOpen, setIsOpen] = useState(true);

    return(
        <>    
            {/*コンポーネント試しおき*/}
            {isOpen && (
                <DialogBaseComponent
                    width="287px"
                    height="233px"
                    onClose={() => setIsOpen(false)}
                />
            )}

            <ListBaseComponent></ListBaseComponent>
        </>
    )
};
