

import styles from "./Layout.module.css";

function Layout({children}) {
  return (
    <>
    <header className={styles.header}>
      <h1>book App</h1>
      <p>
        <a href="http://botostart.ir"> botostart</a>  | React.js full course
      </p>
    </header>
     {children}
    <footer className={styles.footer}><p>Developend by Milad with</p></footer>
    </>
  );
}

export default Layout;



