import FriendListItem from "../FriendListItem/FriendListItem";
import styles from "./FriendList.module.css";

const FriendList = ({ friends }) => {
  return (
    <ul className={styles.friendList}>
      {/* map() fonksiyonu dizideki 5 arkadaşı tek tek gezer */}
      {friends.map(({ id, avatar, name, isOnline }) => (
        <li key={id} className={styles.friendItem}>
          {/* Her bir li içerisine yukarıda yaptığımız tekli kartı yerleştiriyoruz */}
          <FriendListItem avatar={avatar} name={name} isOnline={isOnline} />
        </li>
      ))}
    </ul>
  );
};

export default FriendList;
