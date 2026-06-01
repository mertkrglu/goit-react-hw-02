import styles from "./FriendListItem.module.css";

// Bu bileşen her bir arkadaş için avatar, isim ve online durumu paketlerini (props) alır.
const FriendListItem = ({ avatar, name, isOnline }) => {
  // Koşullu renklendirme: isOnline true ise yeşil (online), false ise kırmızı (offline) class'ını seç
  const statusClass = isOnline ? styles.online : styles.offline;

  return (
    <div className={styles.item}>
      <img src={avatar} alt="Avatar" width="48" className={styles.avatar} />
      <p className={styles.name}>{name}</p>
      {/* Burada hem genel status stilini hem de duruma göre değişen renk stilini birleştiriyoruz */}
      <p className={`${styles.status} ${statusClass}`}>
        {isOnline ? "Online" : "Offline"}
      </p>
    </div>
  );
};

export default FriendListItem;
