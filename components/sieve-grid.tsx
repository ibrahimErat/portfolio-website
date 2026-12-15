const DIVISORS = [2, 3, 5, 7] as const;

function smallestFactor(n: number) {
  return DIVISORS.find((d) => n !== d && n % d === 0);
}

/** Numbers 1 to 100. Multiples of 2, 3, 5 and 7 are removed in turn; primes stay. */
export function SieveGrid() {
  const numbers = Array.from({ length: 100 }, (_, i) => i + 1);
  return (
    <figure>
      <div
        role="img"
        aria-label="The numbers 1 to 100. Multiples of 2, 3, 5 and 7 are coloured and the prime numbers stand out."
        className="grid grid-cols-10 gap-[3px] sm:gap-1"
      >
        {numbers.map((n) => {
          const factor = smallestFactor(n);
          const kind = n === 1 ? "one" : factor ? `f${factor}` : "prime";
          return (
            <span key={n} aria-hidden="true" className={`cell cell-${kind}`}>
              {n}
            </span>
          );
        })}
      </div>
      <figcaption className="mt-4 text-sm leading-relaxed text-muted">
        The Sieve of Eratosthenes: remove the multiples of 2, 3, 5 and 7, and
        only primes are left. On GitHub I go by Eratosthenes.
      </figcaption>
    </figure>
  );
}
