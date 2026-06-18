import css from "./Feedback.module.css";

export default function Feedback({
  feedback: { good, neutral, bad },
  totalFeedback,
  positiveFeedback,
}) {
  return (
    <ul className={css.list}>
      <li className={css.item}>Good: {good}</li>
      <li className={css.item}>Neutral: {neutral}</li>
      <li className={css.item}>Bad: {bad}</li>
      <li className={`${css.item} ${css.total}`}>Total: {totalFeedback}</li>
      <li className={`${css.item} ${css.positive}`}>
        Positive: {positiveFeedback}%
      </li>
    </ul>
  );
}
