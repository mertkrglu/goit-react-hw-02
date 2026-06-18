import css from "./Options.module.css";

export default function Options({
  updateFeedback,
  resetFeedback,
  totalFeedback,
}) {
  return (
    <div className={css.wrapper}>
      <button className={css.btn} onClick={() => updateFeedback("good")}>
        Good
      </button>
      <button className={css.btn} onClick={() => updateFeedback("neutral")}>
        Neutral
      </button>
      <button className={css.btn} onClick={() => updateFeedback("bad")}>
        Bad
      </button>

      {/* Adım 4: En az 1 geri bildirim varsa Sıfırla (Reset) butonunu göster */}
      {totalFeedback > 0 && (
        <button
          className={`${css.btn} ${css.resetBtn}`}
          onClick={resetFeedback}
        >
          Reset
        </button>
      )}
    </div>
  );
}
