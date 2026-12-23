import styles from "./SearchBar.module.css";

function SearchBar({ value, onChange, placeholder = "Поиск монеты..." }) {
  return (
    <input
      id="coin-search"
      className={styles.input}
      type="search"
      value={value}
      maxLength={64}
      onChange={(event) => onChange(event.target.value.slice(0, 64))}
      placeholder={placeholder}
    />
  );
}

export default SearchBar;