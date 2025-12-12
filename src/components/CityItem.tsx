import { Link } from "react-router-dom";
import { CityInterface } from "../Interfaces";
import styles from "./CityItem.module.css";
import { useCitiesContext } from "../hooks/useCitiesContext";
import Spinner from "./Spinner";

interface Props {
  city: CityInterface;
}
const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));

export default function CityItem({ city }: Props) {
  const { currentCity, deleteCity, isLoading } = useCitiesContext();
  const { cityName, emoji, date, id, position } = city;

  function handelClick(e: React.MouseEvent<HTMLButtonElement, MouseEvent>) {
    e.preventDefault();
    void deleteCity(city.id.toString());
  }

  if (isLoading) return <Spinner />;

  return (
    <li>
      <Link
        className={`${styles.cityItem} ${
          id === currentCity?.id ? styles["cityItem--active"] : ""
        }`}
        to={`${id}?lat=${position.lat}&lng=${position.lng}`}
      >
        <span className={styles.emoji}>{emoji}</span>
        <span className={styles.name}>{cityName}</span>
        <time className={styles.date}>({formatDate(date)})</time>
        <button className={styles.deleteBtn} onClick={handelClick}>
          &times;
        </button>
      </Link>
    </li>
  );
}
