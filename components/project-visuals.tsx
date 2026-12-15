import Image from "next/image";
import libraryApp from "@/public/library-app.png";

const panel = "aspect-[4/3] w-full overflow-hidden rounded-lg";

function LibraryVisual() {
  return (
    <div className={`${panel} bg-marigold pt-[9%] pl-[9%]`}>
      <Image
        src={libraryApp}
        alt="The book list of the library app, with available copies and buttons to borrow, edit and delete"
        sizes="(min-width: 768px) 700px, 130vw"
        className="w-[125%] max-w-none rounded-tl-md"
      />
    </div>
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
