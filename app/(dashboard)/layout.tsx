import React from 'react'
import styles from "../page.module.css";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={styles.dashboard}>
        <div className={styles.sidebar}>
            Sidebar
        </div>
        <div className={styles.content}>
            {children}
        </div>
    </div>
  )
}

export default layout