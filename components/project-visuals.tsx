const panel = "aspect-[4/3] w-full overflow-hidden rounded-lg";

function LibraryVisual() {
  // One book is borrowed from the top shelf. The loan card shows the app's rules:
  // 14 days to return, at most three active loans per member.
  const shelves = [
    {
      y: 132,
      books: [
        { w: 22, h: 78, c: "fill-green" },
        { w: 18, h: 88, c: "fill-sky" },
        { w: 26, h: 70, c: "fill-paper" },
        { w: 20, h: 92, c: "fill-wine" },
        { w: 24, h: 0, c: "" }, // the borrowed book
        { w: 19, h: 82, c: "fill-mint" },
        { w: 23, h: 74, c: "fill-rose" },
        { w: 17, h: 86, c: "fill-ink" },
      ],
    },
    {
      y: 252,
      books: [
        { w: 21, h: 84, c: "fill-rose" },
        { w: 25, h: 76, c: "fill-mint" },
        { w: 18, h: 90, c: "fill-ink" },
        { w: 22, h: 72, c: "fill-sky" },
        { w: 20, h: 86, c: "fill-green" },
        { w: 26, h: 80, c: "fill-paper" },
        { w: 19, h: 68, c: "fill-wine" },
        { w: 21, h: 88, c: "fill-mint" },
      ],
    },
  ];
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="Drawing of a bookshelf with one book missing, next to a loan card for that book: due in 14 days, two of three loans used"
      className={`${panel} bg-marigold`}
    >
      {shelves.map((shelf) => {
        let x = 32;
        return (
          <g key={shelf.y}>
            {shelf.books.map((book, i) => {
              const left = x;
              x += book.w + 3;
              if (!book.h) return null;
              return (
                <g key={i}>
                  <rect x={left} y={shelf.y - book.h} width={book.w} height={book.h} rx="2" className={book.c} />
                  <rect
                    x={left + 4}
                    y={shelf.y - book.h + 12}
                    width={book.w - 8}
                    height="4"
                    rx="2"
                    className={book.c === "fill-paper" ? "fill-ink opacity-20" : "fill-paper opacity-60"}
                  />
                </g>
              );
            })}
            <rect x="24" y={shelf.y} width="206" height="9" rx="2" className="fill-ink" />
          </g>
        );
      })}

      <g transform="rotate(5 312 150)">
        <rect x="252" y="50" width="122" height="194" rx="10" className="fill-paper" />
        <rect x="252" y="50" width="122" height="38" rx="10" className="fill-green" />
        <rect x="252" y="76" width="122" height="12" className="fill-green" />
        <text x="267" y="76" className="fill-paper text-[17px] font-semibold">
          Loan
        </text>
        <rect x="267" y="104" width="22" height="34" rx="2" className="fill-coral" />
        <rect x="298" y="110" width="58" height="7" rx="3.5" className="fill-ink" />
        <rect x="298" y="124" width="38" height="6" rx="3" className="fill-ink opacity-30" />
        <text x="267" y="168" className="fill-ink text-[14px]">
          Due in
        </text>
        <text x="267" y="192" className="fill-ink text-[22px] font-semibold">
          14 days
        </text>
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={275 + i * 22}
            cy="221"
            r="7"
            strokeWidth="2"
            className={i < 2 ? "fill-ink stroke-ink" : "fill-none stroke-ink"}
          />
        ))}
        <text x="341" y="226" className="fill-ink text-[13px]">
          2/3
        </text>
      </g>
    </svg>
  );
}

function MoviesVisual() {
  const rows = [186, 252];
  const posters = ["fill-marigold", "fill-sky", "fill-rose", "fill-mint"];
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="Simplified drawing of the film app: a large title on top and rows of posters below"
      className={`${panel} bg-coral`}
    >
      <rect x="112" y="28" width="176" height="340" rx="26" className="fill-ink" />
      <clipPath id="screen">
        <rect x="120" y="36" width="160" height="330" rx="19" />
      </clipPath>
      <g clipPath="url(#screen)">
        <rect x="120" y="36" width="160" height="132" className="fill-green" />
        <circle cx="232" cy="84" r="24" className="fill-marigold" />
        <path d="M120 168 V138 L160 96 L196 136 L220 114 L280 168 Z" className="fill-mint" />
        <rect x="170" y="42" width="60" height="13" rx="6.5" className="fill-ink" />
        {rows.map((y, row) => (
          <g key={y}>
            <rect x="130" y={y - 8} width={row ? 48 : 62} height="5" rx="2.5" className="fill-paper" />
            {posters.map((_, i) => (
              <rect
                key={i}
                x={130 + i * 43}
                y={y + 4}
                width="37"
                height="50"
                rx="4"
                className={posters[(i + row * 2) % 4]}
              />
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}

function FraudVisual() {
  // Test set of the notebook: 98 frauds, 77 found, 21 missed.
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="98 dots, one for each fraud in the test set. 77 are filled because the model found them, 21 are empty because it missed them."
      className={`${panel} bg-sky`}
    >
      {Array.from({ length: 98 }, (_, i) => {
        const found = i < 77;
        return (
          <circle
            key={i}
            cx={38 + (i % 14) * 25}
            cy={42 + Math.floor(i / 14) * 25}
            r={found ? 9 : 8}
            className={found ? "fill-ink" : "fill-none stroke-ink"}
            strokeWidth={2}
          />
        );
      })}
      <text x="29" y="246" className="fill-ink text-[22px] font-semibold">
        77 of 98 frauds found
      </text>
      <text x="29" y="270" className="fill-ink text-[15px]">
        Each dot is one fraud in the test data
      </text>
    </svg>
  );
}

function WineVisual() {
  const models = [
    { name: "Logistic regression", train: 0.757, test: 0.752 },
    { name: "Support vector machine", train: 0.771, test: 0.752 },
    { name: "XGBoost", train: 1.0, test: 0.786 },
  ];
  const x = (value: number) => 36 + ((value - 0.7) / 0.3) * 322;
  return (
    <svg
      viewBox="0 0 400 300"
      role="img"
      aria-label="ROC AUC on training and validation data. Logistic regression 0.76 and 0.75, support vector machine 0.77 and 0.75, XGBoost 1.00 and 0.79."
      className={`${panel} bg-rose`}
    >
      {models.map((model, i) => {
        const y = 56 + i * 73;
        return (
          <g key={model.name} className="text-[15px]">
            <text x="29" y={y - 18} className="fill-wine font-semibold">
              {model.name}
            </text>
            <line x1="29" x2="371" y1={y} y2={y} className="stroke-wine opacity-25" strokeWidth="2" />
            <line x1={x(model.test)} x2={x(model.train)} y1={y} y2={y} className="stroke-wine" strokeWidth="5" />
            <circle cx={x(model.train)} cy={y} r="8" strokeWidth="3" className="fill-rose stroke-wine" />
            <circle cx={x(model.test)} cy={y} r="9" className="fill-wine" />
            <text x={x(model.test)} y={y + 25} textAnchor="middle" className="fill-wine">
              {model.test.toFixed(2)}
            </text>
            {model.train - model.test > 0.1 && (
              <text x={x(model.train)} y={y + 25} textAnchor="middle" className="fill-wine">
                {model.train.toFixed(2)}
              </text>
            )}
          </g>
        );
      })}
      <g className="text-[15px]">
        <circle cx="37" cy="267" r="7" className="fill-wine" />
        <text x="52" y="272" className="fill-wine">Validation</text>
        <circle cx="149" cy="267" r="6" strokeWidth="3" className="fill-rose stroke-wine" />
        <text x="164" y="272" className="fill-wine">Training</text>
        <text x="371" y="272" textAnchor="end" className="fill-wine">ROC AUC</text>
      </g>
    </svg>
  );
}

const visuals = {
  library: LibraryVisual,
  movies: MoviesVisual,
  fraud: FraudVisual,
  wine: WineVisual,
};

export type VisualName = keyof typeof visuals;

export function ProjectVisual({ name }: { name: VisualName }) {
  const Visual = visuals[name];
  return <Visual />;
}
