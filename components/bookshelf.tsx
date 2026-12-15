// [label, height in %, width in rem, colour class]
const books: [string, number, number, string][] = [
  ["Python", 92, 4, "bg-green text-mint"],
  ["Flask", 70, 2.75, "bg-marigold text-ink"],
  ["SQLite", 78, 3, "bg-paper text-ink"],
  ["pytest", 64, 2.5, "bg-coral text-ink"],
  ["Swift", 88, 3.75, "bg-coral text-ink"],
  ["UIKit", 72, 2.75, "bg-green text-mint"],
  ["Core Data", 80, 2.5, "bg-sky text-ink"],
  ["pandas", 74, 3, "bg-wine text-rose"],
  ["scikit-learn", 96, 3.25, "bg-marigold text-ink"],
  ["XGBoost", 82, 2.75, "bg-paper text-ink"],
  ["Java", 66, 3, "bg-sky text-ink"],
  ["C++", 60, 2.5, "bg-green text-mint"],
  ["GitHub Actions", 94, 2.75, "bg-rose text-ink"],
  ["Git", 62, 2.5, "bg-wine text-rose"],
  ["Scrum", 84, 3.5, "bg-coral text-ink"],
];

/** Decorative shelf: every book is a tool from the CV, so it is hidden from screen readers. */
export function Bookshelf() {
  return (
    <div aria-hidden="true" className="border-b-[10px] border-green">
      <div className="mx-auto flex h-52 max-w-[72rem] items-end gap-1 overflow-hidden px-5 sm:h-64 sm:px-10">
        {books.map(([label, height, width, colour]) => (
          <div
            key={label}
            style={{ height: `${height}%`, flex: `${width} 0 ${width * 0.75}rem` }}
            className={`flex items-center justify-center rounded-t-[3px] ${colour}`}
          >
            <span className="rotate-180 text-[0.95rem] font-semibold whitespace-nowrap [writing-mode:vertical-rl] sm:text-lg">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
