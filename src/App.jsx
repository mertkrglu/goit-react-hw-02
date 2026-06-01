import Profile from "./components/Profile/Profile";
import FriendList from "./components/FriendList/FriendList";
import TransactionHistory from "./components/TransactionHistory/TransactionHistory"; // Yeni ekledik

import userData from "./userData.json";
import friends from "./friends.json";
import transactions from "./transactions.json"; // Yeni ekledik

const App = () => {
  return (
    <>
      {/* Görev 1 — Sosyal Medya Profili */}
      <Profile
        name={userData.username}
        tag={userData.tag}
        location={userData.location}
        image={userData.avatar}
        stats={userData.stats}
      />

      {/* Görev 2 — Arkadaş Listesi */}
      <FriendList friends={friends} />

      {/* Görev 3 — İşlem Geçmişi Tablosu */}
      <TransactionHistory items={transactions} />
    </>
  );
};

export default App;
