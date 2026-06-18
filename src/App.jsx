import { useState, useEffect } from "react";
import Description from "./components/Description/Description.jsx";
import Options from "./components/Options/Options.jsx";
import Feedback from "./components/Feedback/Feedback.jsx";
import Notification from "./components/Notification/Notification.jsx";

const initialFeedback = {
  good: 0,
  neutral: 0,
  bad: 0,
};

export default function App() {
  // Adım 6: Durumu yerel depolamadan (localStorage) başlatma
  const [feedback, setFeedback] = useState(() => {
    const savedFeedback = window.localStorage.getItem("saved-feedbacks");
    return savedFeedback !== null ? JSON.parse(savedFeedback) : initialFeedback;
  });

  // Adım 6: Durum her değiştiğinde localStorage'a kaydetme
  useEffect(() => {
    window.localStorage.setItem("saved-feedbacks", JSON.stringify(feedback));
  }, [feedback]);

  // Adım 2: Durum güncelleyici fonksiyon
  const updateFeedback = (feedbackType) => {
    setFeedback((prevFeedback) => ({
      ...prevFeedback,
      [feedbackType]: prevFeedback[feedbackType] + 1,
    }));
  };

  // Adım 4: Geri bildirimleri sıfırlama fonksiyonu
  const resetFeedback = () => {
    setFeedback(initialFeedback);
  };

  // Adım 3 & 5: Türetilmiş durumlar (Derived State)
  const totalFeedback = feedback.good + feedback.neutral + feedback.bad;
  const positiveFeedback =
    totalFeedback > 0 ? Math.round((feedback.good / totalFeedback) * 100) : 0;

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <Description />

      <Options
        updateFeedback={updateFeedback}
        resetFeedback={resetFeedback}
        totalFeedback={totalFeedback}
      />

      {/* Adım 3: Koşullu Render işlemi */}
      {totalFeedback > 0 ? (
        <Feedback
          feedback={feedback}
          totalFeedback={totalFeedback}
          positiveFeedback={positiveFeedback}
        />
      ) : (
        <Notification message="No feedback yet" />
      )}
    </div>
  );
}
