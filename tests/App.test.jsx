import { fireEvent, render, screen } from "@testing-library/react";
import App from "../src/App";
import { primeFactorization } from "../src/functions";

vi.mock("../src/functions", { spy: true });

describe("App", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the Prime Factorization UI", () => {
    render(<App />);
    expect(screen.getByText(/Prime Factorization/i)).to.exist;
    expect(screen.getByText("Version 2026.7.10")).to.exist;
  });

  it("shows how many primes are in each range", () => {
    render(<App />);

    expect(screen.getByRole("row", { name: "1–100 25" })).to.exist;
    expect(screen.getByRole("row", { name: "1–1,000,000 78,498" })).to.exist;
    expect(screen.getByRole("row", { name: /^1–100 25 2, 3, 5, .* 97$/ })).to
      .exist;
    expect(screen.getByRole("row", { name: /^1901–2000 13 1901, .* 1999$/ })).to
      .exist;
  });

  it("shows whether entered numbers are prime or composite", () => {
    render(<App />);
    const input = screen.getByPlaceholderText("Enter a positive integer");

    fireEvent.change(input, { target: { value: "13" } });
    expect(screen.getByText(/13 is a prime number/i)).to.exist;
    expect(localStorage.getItem("primeFactorizationNumber")).toBe("13");

    fireEvent.change(input, { target: { value: "24" } });
    expect(screen.getByText(/24 is a composite number/i)).to.exist;

    fireEvent.change(input, { target: { value: "1" } });
    expect(screen.getByText(/1 is neither prime nor composite/i)).to.exist;
  });

  it("saves a number only after factoring it", () => {
    render(<App />);
    let savedWhileFactoring;
    vi.mocked(primeFactorization).mockImplementationOnce(() => {
      savedWhileFactoring = localStorage.getItem("primeFactorizationNumber");
      return "97";
    });

    fireEvent.change(screen.getByPlaceholderText("Enter a positive integer"), {
      target: { value: "97" },
    });

    expect(savedWhileFactoring).toBeNull();
    expect(localStorage.getItem("primeFactorizationNumber")).toBe("97");
  });

  it("works when browser storage is blocked", () => {
    const blocked = () => {
      throw new DOMException("Access is denied", "SecurityError");
    };
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);

    render(<App />);
    fireEvent.change(screen.getByPlaceholderText("Enter a positive integer"), {
      target: { value: "13" },
    });

    expect(screen.getByText(/13 is a prime number/i)).to.exist;
  });

  it("restores the saved number and result from localStorage", () => {
    localStorage.setItem("primeFactorizationNumber", "13");

    render(<App />);

    expect(screen.getByPlaceholderText("Enter a positive integer").value).toBe(
      "13",
    );
    expect(screen.getByText(/13 is a prime number/i)).to.exist;
  });

  it("shows a positive integer message for empty or invalid values", () => {
    render(<App />);
    const input = screen.getByPlaceholderText("Enter a positive integer");

    fireEvent.change(input, { target: { value: "" } });
    expect(screen.getByText("Please enter a positive integer.")).to.exist;

    fireEvent.change(input, { target: { value: "0" } });
    expect(screen.getByText("Please enter a positive integer.")).to.exist;

    fireEvent.change(input, { target: { value: "2.5" } });
    expect(screen.getByText("Please enter a positive integer.")).to.exist;
  });

  it("toggles and persists dark mode", () => {
    render(<App />);
    const toggle = screen.getByRole("button", { name: /dark mode/i });

    fireEvent.click(toggle);

    expect(localStorage.getItem("darkMode")).toBe("true");
    expect(screen.getByRole("button", { name: /light mode/i })).to.exist;
  });
});
