import styles from "./styles.module.css";
import type {ReactNode} from "react";

interface ContainerProps{
    children: React.ReactNode;
}

export function SectionTitle({children}:ContainerProps){
    return(
        <>
            <h2 className={styles.h2}>
                {children}
            </h2>
            
        </>
    )
}