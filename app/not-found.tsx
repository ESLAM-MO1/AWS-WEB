import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.wrap}>
      <span className={styles.code}>404</span>
      <h1 className={styles.title}>يبدو أنه لا يوجد شيء هنا.</h1>
      <p className={styles.text}>الصفحة التي تبحث عنها غير موجودة أو تم نقلها.</p>
      <Link href="/ar" className="btn">العودة للرئيسية</Link>
    </section>
  );
}
