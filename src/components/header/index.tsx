import styles from "./styles.module.css";
import React from "react"

interface ContainerProps{
    children: React.ReactNode
}

export function Header({children}:ContainerProps){
    return(
        <>
            <header className={styles.header}>
                <h1 className={styles.title}>{children}</h1>
            </header>
        </>
    )
}