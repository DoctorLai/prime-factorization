// functions.js
export function primeFactorization(input) {
  if (input === null || input === undefined || input === "") {
    return "Please enter a number";
  }

  // Accept number | string | bigint
  let n;
  try {
    // Reject non-integers early
    if (
      typeof input === "number" &&
      (!Number.isInteger(input) || !Number.isSafeInteger(input))
    ) {
      return "No prime factors";
    }
    // Convert safely to BigInt
    n = typeof input === "bigint" ? input : BigInt(input);
  } catch {
    return "No prime factors";
  }

  if (n < 2n) return "No prime factors";

  const factors = new Map();
  const add = (p) => factors.set(p, (factors.get(p) ?? 0) + 1);

  // Factor out 2s
  while (n % 2n === 0n) {
    add(2n);
    n /= 2n;
  }
  // Factor out 3s
  while (n % 3n === 0n) {
    add(3n);
    n /= 3n;
  }

  // 6k ± 1 optimization
  let i = 5n;
  while (i * i <= n) {
    while (n % i === 0n) {
      add(i);
      n /= i;
    }
    const j = i + 2n;
    while (n % j === 0n) {
      add(j);
      n /= j;
    }
    i += 6n;
  }
  if (n > 1n) add(n);

  return [...factors.entries()]
    .map(([p, e]) =>
      e === 1 ? `${p.toString()}` : `${p.toString()}<sup>${e}</sup>`,
    )
    .join(" * ");
}

export function isPrime(input) {
  let number;
  try {
    if (
      typeof input === "number" &&
      (!Number.isInteger(input) || !Number.isSafeInteger(input))
    ) {
      return false;
    }
    number = typeof input === "bigint" ? input : BigInt(input);
  } catch {
    return false;
  }

  if (number < 2n) {
    return false;
  }
  if (number === 2n || number === 3n) {
    return true;
  }
  if (number % 2n === 0n || number % 3n === 0n) {
    return false;
  }

  let divisor = 5n;
  while (divisor * divisor <= number) {
    if (number % divisor === 0n || number % (divisor + 2n) === 0n) {
      return false;
    }
    divisor += 6n;
  }

  return true;
}

export function isPositiveIntegerInput(input) {
  if (typeof input === "bigint") {
    return input > 0n;
  }
  if (typeof input === "number") {
    return Number.isInteger(input) && Number.isSafeInteger(input) && input > 0;
  }
  if (typeof input !== "string") {
    return false;
  }

  const trimmedInput = input.trim();
  return /^\d+$/.test(trimmedInput) && BigInt(trimmedInput) > 0n;
}

// Generate all primes up to a given limit using the Sieve of Eratosthenes
export function generatePrimes(limit) {
  // Same as before; limit is a small Number (e.g., 1000)
  const n = Math.floor(Number(limit));
  if (n < 2 || !Number.isFinite(n)) {
    return [];
  }
  const sieve = Array(n + 1).fill(true);
  sieve[0] = sieve[1] = false;
  for (let i = 2; i * i <= n; i++) {
    if (sieve[i]) {
      for (let j = i * i; j <= n; j += i) sieve[j] = false;
    }
  }
  return sieve.map((p, i) => (p ? i : null)).filter(Boolean);
}

// How many primes there are from 1 to each limit. Counting to a million on
// every visit would slow the page, so these are fixed. The tests check them.
export const PRIME_TOTALS = [
  [100, 25],
  [1_000, 168],
  [2_000, 303],
  [10_000, 1_229],
  [100_000, 9_592],
  [1_000_000, 78_498],
];

// Group the primes up to a limit into ranges of `size`: 1-100, 101-200, ...
export function primesByRange(limit, size) {
  const allPrimes = generatePrimes(limit);
  const ranges = [];
  for (let from = 1; from <= limit; from += size) {
    const to = Math.min(from + size - 1, limit);
    const primes = allPrimes.filter((p) => p >= from && p <= to);
    ranges.push({ from, to, primes });
  }
  return ranges;
}
