import React, {ChangeEvent, KeyboardEvent, useCallback, useRef, useState, WheelEvent} from 'react';
import styled, {css} from 'styled-components';
import {InputProps} from '../common/InputProps';
import {ArrowDownIcon} from '../../../icons/ArrowDownIcon';
import {ArrowUpIcon} from '../../../icons/ArrowUpIcon';
import {LockIcon} from '../../../icons/LockIcon';
import {Override} from '../../../shared/override';
import {Key} from '../../../shared/key';
import {AkeneoThemedProps, getColor, getFontSize} from '../../../theme/theme';
import {useShortcut} from '../../../hooks/useShortcut';

const NumberInputContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const Input = styled.input<{$readOnly?: boolean; $invalid?: boolean} & AkeneoThemedProps>`
  width: 100%;
  height: 40px;
  border: 1px solid ${({$invalid}) => ($invalid ? getColor('red', 100) : getColor('grey', 80))};
  border-radius: 2px;
  background: ${({$readOnly}) => ($readOnly ? getColor('grey', 20) : getColor('white'))};
  color: ${({$readOnly}) => ($readOnly ? getColor('grey', 100) : getColor('grey', 140))};
  font-size: ${getFontSize('default')};
  line-height: 40px;
  padding: 0 ${({$readOnly}) => ($readOnly ? '35px' : '15px')} 0 15px;
  box-sizing: border-box;
  outline-style: none;
  appearance: textfield;
  ${({$readOnly}) =>
    $readOnly &&
    css`
      overflow: hidden;
      text-overflow: ellipsis;
    `}

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
  }

  &:focus {
    box-shadow: 0 0 0 2px ${getColor('blue', 40)};
  }

  &::placeholder {
    opacity: 1;
    color: ${getColor('grey', 100)};
  }
`;

// CSS highlights cannot reach the input's value (browser-internal shadow DOM): they tint this
// transparent copy instead, composed from Input so the text metrics match glyph for glyph.
// The copy is inert so the browser's find-in-page (which matches transparent text, but skips
// inert nodes) does not count the value twice; highlight painting is unaffected by inertness.
const ValueMirror = styled(Input).attrs({as: 'div', inert: ''})`
  && {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    white-space: pre;
    pointer-events: none;
    color: transparent;
    background: none;
    box-shadow: none;
    border-color: transparent;
    mix-blend-mode: multiply;
  }

  ${NumberInputContainer}:focus-within & {
    display: none;
  }
`;

const ReadOnlyIcon = styled(LockIcon)`
  position: absolute;
  right: 0;
  top: 0;
  margin: 12px;
  color: ${getColor('grey', 100)};
`;

const IncrementIconContainer = styled.div`
  position: absolute;
  right: 0;
  top: 0;
  margin: 0 12px;
  display: flex;
  flex-direction: column;
  height: 100%;
  justify-content: center;
  cursor: pointer;
  user-select: none;
  color: ${getColor('grey', 100)};
`;

type NumberInputProps = Override<
  Override<Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onWheel'>, InputProps<string>>,
  (
    | {
        readOnly: true;
      }
    | {
        readOnly?: boolean;
        onChange?: (newValue: string) => void;
      }
  ) & {
    /**
     * Value of the input (it's a string to be able to manage weird cases externally)
     */
    value: string;

    /**
     * Placeholder displayed when the input is empty.
     */
    placeholder?: string;

    /**
     * The minimum value to accept for this input.
     * This attribute is not used to validate the field nor constriant user input.
     */
    min?: number;

    /**
     * The maximum value to accept for this input.
     * This attribute is not used to validate the field nor constriant user input.
     */
    max?: number;

    /**
     * A stepping interval to use when using up and down arrows to adjust the value, as well as for validation.
     * Use `any` for decimal values.
     */
    step?: number | 'any';

    /**
     * Value that applies when the input is empty: the up and down arrows step from it instead of from `min`.
     */
    emptyValue?: number;

    /**
     * Defines if the input is valid on not.
     */
    invalid?: boolean;

    /**
     * Callback called when the user hit enter on the field.
     */
    onSubmit?: () => void;

    /**
     * @internal
     */
    withIncrementIcons?: boolean;

    /**
     * Allows text highlights (e.g. tinting the occurrences of a searched text)
     * to be painted over the displayed value.
     */
    highlightable?: boolean;
  }
>;

/**
 * Number input allows the user to enter content and data when the expected user input is only numbers.
 */
const NumberInput = React.forwardRef<HTMLInputElement, NumberInputProps>(
  (
    {
      invalid,
      onChange,
      readOnly,
      step,
      value,
      emptyValue,
      onSubmit,
      withIncrementIcons = true,
      highlightable = false,
      ...rest
    }: NumberInputProps,
    forwardedRef
  ) => {
    const internalRef = useRef<HTMLInputElement | null>(null);
    forwardedRef = forwardedRef ?? internalRef;
    const [hasBadInput, setHasBadInput] = useState(false);

    const handleWheel = (event: WheelEvent<HTMLInputElement>) => {
      event.currentTarget.blur();
    };

    const handleChange = useCallback(
      (event: ChangeEvent<HTMLInputElement>) => {
        setHasBadInput(event.currentTarget.validity.badInput);
        if (!readOnly && onChange) onChange(event.currentTarget.value);
      },
      [readOnly, onChange]
    );

    const handleEnter = () => {
      !readOnly && onSubmit?.();
    };
    useShortcut(Key.Enter, handleEnter, forwardedRef);

    const stepInput = useCallback(
      (direction: 'up' | 'down'): boolean => {
        if (
          !forwardedRef ||
          'function' === typeof forwardedRef ||
          !forwardedRef.current ||
          readOnly ||
          !onChange ||
          'any' === step
        ) {
          return false;
        }

        const input = forwardedRef.current;
        if ('' === input.value && undefined !== emptyValue) {
          input.value = `${emptyValue}`;
        }
        if ('up' === direction) {
          input.stepUp(step);
        } else {
          input.stepDown(step);
        }
        onChange(input.value);

        return true;
      },
      [forwardedRef, step, readOnly, onChange, emptyValue]
    );
    const handleIncrement = () => stepInput('up');
    const handleDecrement = () => stepInput('down');

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      if (undefined !== emptyValue && '' === event.currentTarget.value) {
        if ('ArrowUp' === event.key && handleIncrement()) {
          event.preventDefault();
        }
        if ('ArrowDown' === event.key && handleDecrement()) {
          event.preventDefault();
        }
      }
      rest.onKeyDown?.(event);
    };

    // `hasBadInput` is only cleared inside `handleChange`, so if the parent resets `value`
    // externally (e.g. discarding changes) without the user retyping, it could otherwise stay
    // stuck. Bad input always leaves `value` at '', so gating on that avoids a stale red border.
    const isInvalid = invalid || (hasBadInput && value === '');

    return (
      <NumberInputContainer>
        <Input
          ref={forwardedRef}
          onChange={handleChange}
          type="number"
          readOnly={readOnly}
          disabled={readOnly}
          aria-invalid={isInvalid}
          $invalid={isInvalid}
          $readOnly={readOnly}
          autoComplete="off"
          value={value}
          title={value}
          step={step}
          {...rest}
          onKeyDown={handleKeyDown}
          onWheel={handleWheel}
        />
        {highlightable && (
          <ValueMirror aria-hidden={true} className={rest.className} $readOnly={readOnly}>
            {value}
          </ValueMirror>
        )}
        {readOnly && <ReadOnlyIcon size={16} />}
        {!readOnly && withIncrementIcons && 'any' !== step && (
          <IncrementIconContainer>
            <ArrowUpIcon size={16} data-testid="increment-number-input" onClick={handleIncrement} />
            <ArrowDownIcon size={16} data-testid="decrement-number-input" onClick={handleDecrement} />
          </IncrementIconContainer>
        )}
      </NumberInputContainer>
    );
  }
);

export {NumberInput};
export type {NumberInputProps};
