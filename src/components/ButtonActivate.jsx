import { useEffect, useState } from "react";
import Circle from "./Circle";

export default function FollowMouse() {
    const [enable, setEnable] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 })


    useEffect(() => {
        console.log("usereffec");

        const handleMove = (event) => {
            const { clientX, clientY } = event
            setPosition({ x: clientX, y: clientY })
        }



        if (enable) {
            window.addEventListener('pointermove', handleMove)
        }

        return () => {

            window.removeEventListener('pointermove', handleMove)
        }

    }, [enable]);


    useEffect(() => {
        document.body.classList.toggle('no-cursor', enable)

        return () => {
            document.body.classList.remove('no-cursor')
        }
    }, [enable])

    return (
        <main>
            {enable && <Circle position={position} />}

            <button onClick={() => { setEnable(!enable) }}>

                {enable ? "Desactivar" : "Activar"} seguir puntero

            </button>
        </main>

    );
}