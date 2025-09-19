import styles from "./page.module.css";
import React from "react";

const error = () => {
  return (
    <div className={styles.page}>
      <p style={{ color: "black" }}>404 bananeado</p>
    </div>
  );
};

export default error;
