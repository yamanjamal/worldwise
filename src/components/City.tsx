import { useParams } from "react-router-dom";
import { useEffect } from "react";

import styles from "./City.module.css";
import { useCitiesContext } from "../hooks/useCitiesContext";
import Spinner from "./Spinner";
import BackButton from "./BackButton";

const formatDate = (date: string | number | Date) => {
  try {
    const inputDate = new Date(date);
    if (isNaN(inputDate.getTime())) {
      // Handle the case where the date is invalid
      return "Invalid Date";
    }

    return new Intl.DateTimeFormat("en", {
      day: "numeric",
      month: "long",
      year: "numeric",
      weekday: "long",
    }).format(inputDate);
  } catch (error) {
    console.error("Error formatting date:", error);
    return "Invalid Date";
  }
};

function City() {
  const { id } = useParams();
  // const [searchParams, setSearchParams] = useSearchParams();

  // const lat = searchParams.get("lat");
  // const lng = searchParams.get("lng");
  // TEMP DATA

  const { getCity, currentCity, isLoading } = useCitiesContext();
  useEffect(() => {
    if (id) {
      void getCity(id);
    }
  }, [id, getCity]);

  if (isLoading) return <Spinner />;

  return (
    <div className={styles.city}>
      <div className={styles.row}>
        <h6>City name</h6>
        <h3>
          <span>{currentCity?.emoji}</span> {currentCity?.cityName}
        </h3>
      </div>

      <div className={styles.row}>
        <h6>You went to {currentCity?.cityName} on</h6>
        <p>{formatDate(currentCity?.date || "")}</p>
      </div>

      {currentCity?.notes && (
        <div className={styles.row}>
          <h6>Your notes</h6>
          <p>{currentCity?.notes}</p>
        </div>
      )}

      <div className={styles.row}>
        <h6>Learn more</h6>
        <a
          href={`https://en.wikipedia.org/wiki/${
            currentCity?.cityName ? currentCity?.cityName : ""
          }`}
          target="_blank"
          rel="noreferrer"
        >
          Check out {currentCity?.cityName} on Wikipedia &rarr;
        </a>
      </div>

      <div>
        <BackButton />
      </div>
    </div>
  );
}

export default City;
