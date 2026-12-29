import { Minus, Plus } from 'lucide-react';
import { formatKg, parseNumericInput } from '../utils/quizLogic';

interface BodyMeasurePickerProps {
  id: string;
  label: string;
  unit: 'kg' | 'cm' | 'anos';
  value: string;
  min: number;
  max: number;
  step: number;
  fallbackValue: number;
  formatSecondary?: (num: number) => string;
  ticks: number[];
  onChange: (nextRaw: string) => void;
  onEnter?: () => void;
}

export function BodyMeasurePicker({
  id,
  label,
  unit,
  value,
  min,
  max,
  step,
  fallbackValue,
  formatSecondary,
  ticks,
  onChange,
  onEnter,
}: BodyMeasurePickerProps) {
  const parsed = parseNumericInput(value);
  const safeNumber = Number.isFinite(parsed)
    ? Math.min(Math.max(parsed, min), max)
    : fallbackValue;
  const fillPercent = Math.min(Math.max(((safeNumber - min) / (max - min)) * 100, 0), 100);

  const commitNumber = (num: number) => {
    const clamped = Math.min(Math.max(num, min), max);
    const rounded = step < 1 ? Math.round(clamped * 2) / 2 : Math.round(clamped);
    onChange(step < 1 ? rounded.toFixed(1).replace('.', ',') : String(rounded));
  };

  return (
    <div className="bg-[#F6F8F4] border border-[#D6DFD2] rounded-xl p-4 sm:p-5 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <label htmlFor={id} className="text-sm font-semibold text-[#11261B]">
            {label}
          </label>
          <span className="text-xs font-medium text-[#495D51] tabular-nums">
            {unit === 'kg'
              ? `${formatKg(min).replace(',0', '')} – ${formatKg(max).replace(',0', '')} ${unit}`
              : `${min} – ${max} ${unit}`}
          </span>
        </div>

        {/* Interactive stepper + direct editable display */}
        <div className="flex items-center justify-between gap-2 mb-4 min-h-[72px]">
          <button
            type="button"
            aria-label={`Diminuir ${label.toLowerCase()}`}
            onClick={() => commitNumber(safeNumber - step)}
            disabled={safeNumber <= min}
            className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border border-[#C6D2C1] text-[#11261B] hover:border-[#1B7A43] hover:text-[#1B7A43] active:scale-95 disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer shrink-0"
          >
            <Minus className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </button>

          <div className="flex-1 flex flex-col items-center justify-center min-w-0">
            <div className="inline-flex items-baseline justify-center gap-1 max-w-full">
              <span className="inline-grid items-center">
                <span
                  aria-hidden="true"
                  className="col-start-1 row-start-1 font-display text-4xl sm:text-[2.75rem] font-bold tabular-nums leading-none whitespace-pre invisible px-0.5"
                >
                  {value || (unit === 'cm' ? '---' : '--')}
                </span>
                <input
                  id={id}
                  type="text"
                  size={1}
                  inputMode={step < 1 ? 'decimal' : 'numeric'}
                  value={value}
                  placeholder={unit === 'cm' ? '---' : '--'}
                  onChange={(e) => onChange(e.target.value)}
                  onBlur={() => {
                    if (Number.isFinite(parsed)) {
                      commitNumber(parsed);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && onEnter) onEnter();
                  }}
                  aria-label={`${label} (${unit})`}
                  className="col-start-1 row-start-1 w-full min-w-0 font-display text-4xl sm:text-[2.75rem] font-bold tabular-nums text-[#11261B] placeholder:text-[#96A59A] bg-transparent text-center leading-none border-b-2 border-transparent focus:border-[#1B7A43] focus:outline-none transition-colors px-0.5"
                />
              </span>
              <span className="font-display text-xl sm:text-2xl font-bold text-[#1B7A43] leading-none shrink-0">
                {unit}
              </span>
            </div>
            {formatSecondary && Number.isFinite(parsed) && (
              <p className="text-xs font-medium text-[#495D51] tabular-nums mt-1">
                {formatSecondary(safeNumber)}
              </p>
            )}
          </div>

          <button
            type="button"
            aria-label={`Aumentar ${label.toLowerCase()}`}
            onClick={() => commitNumber(safeNumber + step)}
            disabled={safeNumber >= max}
            className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border border-[#C6D2C1] text-[#11261B] hover:border-[#1B7A43] hover:text-[#1B7A43] active:scale-95 disabled:opacity-40 disabled:pointer-events-none transition-all cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Tactile precision slider */}
      <div className="pt-1">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={safeNumber}
          onChange={(e) => commitNumber(Number(e.target.value))}
          aria-label={`Ajustar ${label.toLowerCase()}`}
          className="measure-slider"
          style={{ '--slider-fill': `${fillPercent}%` } as React.CSSProperties}
        />

        <div className="flex items-center justify-between mt-2.5 px-0.5">
          {ticks.map((tick) => {
            const isActive = Math.abs(safeNumber - tick) < (max - min) * 0.04;
            return (
              <button
                key={tick}
                type="button"
                onClick={() => commitNumber(tick)}
                className={`text-[11px] tabular-nums transition-colors cursor-pointer ${
                  isActive
                    ? 'font-bold text-[#1B7A43]'
                    : 'font-medium text-[#495D51]/80 hover:text-[#11261B]'
                }`}
              >
                {unit === 'kg' ? formatKg(tick).replace(',0', '') : tick}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
