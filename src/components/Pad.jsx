import { useState } from "react";
function Pad(props) {
    // console.log(props.id);


    // const [isOn, setIsOn] = useState(props.isOn)
    const styles = {
        // backgroundColor: props.darkMode ? "#222222" : "#cccccc",
        backgroundColor: props.color,
        on: props.isOn ? "on" : undefined
    }

    function handleButton() {
        setIsOn((prev) => {
            return !prev
        })
    }
    return (
        <button
            style={styles}
            className={props.isOn ? "on" : undefined}
            // onClick={handleButton}
            // onClick={props.toggle}

            // {/**to know the exact button being clicked**/}
            onClick={() => props.toggle(props.id)}
        ></button>
    )
}
export default Pad;
