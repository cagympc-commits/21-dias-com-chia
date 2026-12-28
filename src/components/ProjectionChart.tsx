import { formatKg, type ProjectionPoint } from '../utils/quizLogic';

interface ProjectionChartProps {
  points: ProjectionPoint[];
  targetWeight: number;
}

export function ProjectionChart({ points, targetWeight }: ProjectionChartProps) {
  const width = 640;
  const height = 270;
  const padLeft = 56;
  const padRight = 28;
  const padTop = 28;
  const padBottom = 46;

  const allValues = [
    ...points.map((p) => p.withChia),
    ...points.map((p) => p.withoutProtocol),
  ];
  const rawMin = Math.min(...allValues);
  const rawMax = Math.max(...allValues);
  const padding = Math.max(0.8, (rawMax - rawMin) * 0.28);
  const minVal = Math.floor((rawMin - padding) * 10) / 10;
  const maxVal = Math.ceil((rawMax + padding) * 10) / 10;
  const rangeY = Math.max(1, maxVal - minVal);

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const xForDay = (day: number) => padLeft + (day / 21) * plotW;
  const yForWeight = (kg: number) => padTop + ((maxVal - kg) / rangeY) * plotH;

  const chiaPath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${xForDay(p.day).toFixed(1)} ${yForWeight(p.withChia).toFixed(1)}`)
    .join(' ');

  const areaPath = `${chiaPath} L ${xForDay(21).toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${xForDay(0).toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  const withoutPath = points
    .map(
      (p, idx) =>
        `${idx === 0 ? 'M' : 'L'} ${xForDay(p.day).toFixed(1)} ${yForWeight(p.withoutProtocol).toFixed(1)}`
    )
    .join(' ');

  const yTicks = 4;
  const tickValues = Array.from({ length: yTicks + 1 }, (_, i) =>
    Number((maxVal - (rangeY / yTicks) * i).toFixed(1))
  );

  const startPoint = points[0];
  const endPoint = points[points.length - 1];

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-medium text-[#11261B]">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block w-5 h-[3px] bg-[#1B7A43] rounded-full" aria-hidden="true" />
            <span>Com o protocolo 21 Dias com Chia</span>
          </span>
          <span className="inline-flex items-center gap-2 text-[#495D51]">
            <span className="inline-block w-5 h-0 border-t-2 border-dashed border-[#8E9B92]" aria-hidden="true" />
            <span>Tentando no improviso</span>
          </span>
        </div>
        <span className="text-xs text-[#495D51] tabular-nums">
          Ciclo de 21 dias: {formatKg(startPoint.withChia)} kg → {formatKg(endPoint.withChia)} kg · Meta final:{' '}
          {formatKg(targetWeight)} kg
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-w-[320px]"
          role="img"
          aria-labelledby="chart-title chart-desc"
        >
          <title id="chart-title">Projeção de peso em 21 dias</title>
          <desc id="chart-desc">
            Comparativo entre a curva de perda de peso estimada com o protocolo 21 Dias com Chia, indo de{' '}
            {formatKg(startPoint.withChia)} kg para {formatKg(endPoint.withChia)} kg, e a tendência estável de quem
            tenta sem protocolo.
          </desc>

          <defs>
            <linearGradient id="chiaAreaFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#1B7A43" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#1B7A43" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {tickValues.map((val, idx) => {
            const y = yForWeight(val);
            return (
              <g key={`${val}-${idx}`}>
                <line x1={padLeft} y1={y} x2={width - padRight} y2={y} stroke="#E1E8DD" strokeWidth="1" />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#495D51] text-[11px]"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {formatKg(val).replace(',0', '')} kg
                </text>
              </g>
            );
          })}

          {points.map((p) => {
            const x = xForDay(p.day);
            return (
              <text
                key={p.day}
                x={x}
                y={height - 16}
                textAnchor="middle"
                className="fill-[#495D51] text-[11px]"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {p.day === 0 ? 'Hoje' : `Dia ${p.day}`}
              </text>
            );
          })}

          <path d={areaPath} fill="url(#chiaAreaFill)" />

          <path
            d={withoutPath}
            fill="none"
            stroke="#8E9B92"
            strokeWidth="2"
            strokeDasharray="6 5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d={chiaPath}
            fill="none"
            stroke="#1B7A43"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((p) => (
            <circle
              key={`dot-${p.day}`}
              cx={xForDay(p.day)}
              cy={yForWeight(p.withChia)}
              r={p.day === 0 || p.day === 21 ? 5.5 : 3.5}
              fill={p.day === 21 ? '#C44012' : '#1B7A43'}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          ))}

          <text
            x={xForDay(endPoint.day)}
            y={yForWeight(endPoint.withChia) - 12}
            textAnchor="end"
            className="fill-[#C44012] text-[12px] font-bold"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {formatKg(endPoint.withChia)} kg
          </text>

          <text
            x={xForDay(endPoint.day)}
            y={Math.max(padTop + 12, yForWeight(endPoint.withoutProtocol) - 10)}
            textAnchor="end"
            className="fill-[#495D51] text-[11px] font-medium"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {formatKg(endPoint.withoutProtocol)} kg
          </text>
        </svg>
      </div>
    </div>
  );
}
