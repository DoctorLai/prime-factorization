import { useState, useEffect } from "react";
import {
  PRIME_TOTALS,
  isPositiveIntegerInput,
  isPrime,
  primeFactorization,
  primesByRange,
} from "./functions";

const NUMBER_STORAGE_KEY = "primeFactorizationNumber";
const APP_VERSION = "2026.7.10";
const PRIME_RANGES = primesByRange(2000, 100);

// localStorage does not exist when vite.config.js prerenders the page, and
// throws when the browser blocks it or it is full. The app works without it.
function load(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Not remembered for the next visit.
  }
}

function getFactorizationResult(value) {
  if (!isPositiveIntegerInput(value)) {
    return "Please enter a positive integer.";
  }

  // This string is rendered as HTML, so build it from the parsed number only.
  const n = BigInt(value);
  const factors = primeFactorization(n);
  let category = isPrime(n) ? "a prime number" : "a composite number";
  if (n === 1n) {
    category = "neither prime nor composite";
  }
  return `${n} => ${factors}<br/><br/>(${n} is ${category})`;
}

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = load("darkMode");
    return saved === "true";
  });

  const [number, setNumber] = useState(() => {
    return load(NUMBER_STORAGE_KEY) ?? "24";
  });
  const [result, setResult] = useState(() => getFactorizationResult(number));

  useEffect(() => {
    save("darkMode", darkMode);
  }, [darkMode]);

  const handleChange = (e) => {
    const value = e.target.value;
    setNumber(value);
    setResult(getFactorizationResult(value));
    // Save last, so a number too large to factor does not freeze every reload.
    save(NUMBER_STORAGE_KEY, value);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div>
        <h1>🔢 Prime Factorization App</h1>
        <input
          type="number"
          value={number}
          onChange={handleChange}
          placeholder="Enter a positive integer"
        />

        {result && (
          <div className="result-box">
            <h2>
              {" "}
              <span dangerouslySetInnerHTML={{ __html: result }} />
            </h2>
          </div>
        )}
      </div>

      <div>
        <h3>How Many Primes Are There?</h3>
        <table className="primes">
          <thead>
            <tr>
              <th scope="col">Range</th>
              <th scope="col">Count</th>
            </tr>
          </thead>
          <tbody>
            {PRIME_TOTALS.map(([limit, count]) => (
              <tr key={limit}>
                <th scope="row">1–{limit.toLocaleString("en")}</th>
                <td>{count.toLocaleString("en")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <h3>All Prime Numbers up to 2000:</h3>
        <table className="primes">
          <thead>
            <tr>
              <th scope="col">Range</th>
              <th scope="col">Count</th>
              <th scope="col">Primes</th>
            </tr>
          </thead>
          <tbody>
            {PRIME_RANGES.map(({ from, to, primes }) => (
              <tr key={from}>
                <th scope="row">
                  {from}–{to}
                </th>
                <td>{primes.length}</td>
                <td>{primes.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
      </button>

      <footer>
        <div className="footer">
          <p>
            Made with ❤️ by{" "}
            <a
              href="https://github.com/doctorlai"
              target="_blank"
              rel="noopener noreferrer"
            >
              @justyy
            </a>
          </p>
          <p>
            If you found this useful, consider buying me a{" "}
            <a
              href="https://buymeacoffee.com/y0btg5r"
              target="_blank"
              rel="noopener noreferrer"
            >
              coffee
            </a>{" "}
            ☕
          </p>
          <p>
            Open Source on{" "}
            <a
              href="https://github.com/DoctorLai/prime-factorization"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>{" "}
            | Alternative Tool:{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://helloacm.com/tools/factor/"
            >
              Integer Factorization to Prime Factors with API
            </a>
          </p>
          <p>
            <a href="./docs/">Tutorial</a> |{" "}
            <a
              href="https://github.com/DoctorLai/prime-factorization/blob/main/PRIVACY.md"
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy Policy
            </a>
          </p>
          <p className="version">Version {APP_VERSION}</p>
        </div>
      </footer>
    </div>
  );
}
