import styles from "./TransactionHistory.module.css";

// Bu bileşen dışarıdan 'items' adında işlem geçmişi dizisini prop olarak alır
const TransactionHistory = ({ items }) => {
  return (
    <table className={styles.transactionHistory}>
      <thead>
        <tr>
          <th className={styles.tableHeader}>Type</th>
          <th className={styles.tableHeader}>Amount</th>
          <th className={styles.tableHeader}>Currency</th>
        </tr>
      </thead>

      <tbody>
        {/* JSON'dan gelen her bir işlem nesnesi için bir satır (tr) oluşturuyoruz */}
        {items.map(({ id, type, amount, currency }) => (
          <tr key={id} className={styles.tableRow}>
            {/* typeColumn sınıfını ilk harfi büyük yapmak için ekledik */}
            <td className={`${styles.tableData} ${styles.typeColumn}`}>
              {type}
            </td>
            <td className={styles.tableData}>{amount}</td>
            <td className={styles.tableData}>{currency}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TransactionHistory;
