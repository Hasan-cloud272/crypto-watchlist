import tableStyles from "./CoinTable.module.css";
import styles from "./CoinTableSkeleton.module.css";

const ROWS = 10;

function CoinTableSkeleton() {
  return (
    <div
      className={tableStyles.scroll}
      role="status"
      aria-label="Загрузка данных"
    >
      <table className={tableStyles.table} aria-hidden="true">
        <thead>
          <tr>
            <th />
            <th>Монета</th>
            <th className={tableStyles.number}>Цена</th>
            <th className={tableStyles.number}>24ч</th>
            <th className={tableStyles.number}>Капитализация</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: ROWS }, (_, i) => (
            <tr key={i}>
              <td>
                <span className={`${styles.bar} ${styles.star}`} />
              </td>
              <td>
                <div className={styles.coin}>
                  <span className={`${styles.bar} ${styles.circle}`} />
                  <span className={`${styles.bar} ${styles.name}`} />
                </div>
              </td>
              <td className={tableStyles.number}>
                <span className={`${styles.bar} ${styles.value}`} />
              </td>
              <td className={tableStyles.number}>
                <span className={`${styles.bar} ${styles.value}`} />
              </td>
              <td className={tableStyles.number}>
                <span className={`${styles.bar} ${styles.value}`} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CoinTableSkeleton;