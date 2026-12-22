import styles from "./Ticker.module.css";

export function Ticker({ items }: { items: string[] }) {
  return (
    <div className={styles.ticker} aria-hidden="true">
      <div className={styles.track}>
        {[0, 1].map((copy) => (
          <div className={styles.group} key={copy}>
            {items.map((item, index) => (
              <span className={styles.item} key={`${copy}-${index}`}>
                {item}
                <span className={styles.star}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
