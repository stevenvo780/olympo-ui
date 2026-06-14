import * as React from "react";
import { cx } from "../utils";

export interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
}

/** Radio — a single `input[type=radio]` styled with `cui-radio`, optionally wrapped with a label. */
export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { label, className, id, disabled, ...rest },
  ref
) {
  const input = (
    <input
      ref={ref}
      type="radio"
      id={id}
      className={cx("cui-radio", className)}
      disabled={disabled}
      {...rest}
    />
  );
  if (label === undefined) return input;
  return (
    <label className={cx("cui-row", disabled && "cui-radio--disabled")} htmlFor={id}>
      {input}
      <span className="cui-label">{label}</span>
    </label>
  );
});

interface RadioGroupCtx {
  name?: string;
  value?: string;
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}
const Ctx = React.createContext<RadioGroupCtx | null>(null);

export interface RadioGroupProps extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, "onChange"> {
  name?: string;
  value?: string;
  onChange?: (value: string, event: React.ChangeEvent<HTMLInputElement>) => void;
  legend?: React.ReactNode;
}

/**
 * RadioGroup — a `<fieldset>` wrapper that coordinates child `Radio`s via context,
 * sharing `name`, controlled `value`, and `onChange`. Children may also be plain
 * `input[type=radio]` elements.
 */
export function RadioGroup({
  name,
  value,
  onChange,
  legend,
  disabled,
  className,
  children,
  ...rest
}: RadioGroupProps) {
  const handleChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => onChange?.(event.target.value, event),
    [onChange]
  );

  const ctx = React.useMemo<RadioGroupCtx>(
    () => ({ name, value, onChange: (_v, e) => handleChange(e), disabled }),
    [name, value, handleChange, disabled]
  );

  return (
    <fieldset className={cx("cui-field", className)} disabled={disabled} {...rest}>
      {legend !== undefined && <legend className="cui-label">{legend}</legend>}
      <Ctx.Provider value={ctx}>{children}</Ctx.Provider>
    </fieldset>
  );
}

/**
 * RadioGroupItem — a `Radio` bound to the enclosing `RadioGroup`'s context.
 * Falls back to standalone behavior when used outside a group.
 */
export const RadioGroupItem = React.forwardRef<HTMLInputElement, RadioProps & { value: string }>(
  function RadioGroupItem({ value, name, checked, disabled, onChange, ...rest }, ref) {
    const group = React.useContext(Ctx);
    return (
      <Radio
        ref={ref}
        value={value}
        name={name ?? group?.name}
        checked={group ? group.value === value : checked}
        disabled={disabled ?? group?.disabled}
        onChange={(event) => {
          onChange?.(event);
          group?.onChange?.(event.target.value, event);
        }}
        {...rest}
      />
    );
  }
);
