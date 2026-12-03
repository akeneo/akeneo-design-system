import React, {HTMLAttributes, KeyboardEvent, ReactNode, Ref, SyntheticEvent} from 'react';
import styled, {css} from 'styled-components';
import {AkeneoThemedProps, getColor, getFontSize} from '../../theme/theme';
import {useId} from '../../hooks/useId';
import {useShortcut} from '../../hooks/useShortcut';
import {Key} from '../../shared/key';
import {Override} from '../../shared/override';

const Container = styled.div`
  display: flex;
  line-height: 20px;
`;

const RadioCircle = styled.div<{checked: boolean; readOnly: boolean} & AkeneoThemedProps>`
  position: relative;
  height: 20px;
  width: 20px;
  border: 1px solid ${getColor('grey80')};
  border-radius: 50%;
  background-color: ${getColor('grey20')};
  transition: background-color 0.2s ease-out;
  box-sizing: border-box;
  flex-shrink: 0;
  cursor: pointer;
  outline: none;

  &:focus-visible {
    box-shadow: 0 0 0 2px ${getColor('blue40')};
  }

  &::after {
    content: '';
    position: absolute;
    top: 4px;
    left: 4px;
    height: 10px;
    width: 10px;
    border-radius: 50%;
    background-color: ${getColor('white')};
    opacity: 0;
    transition: opacity 0.1s ease-out;
  }

  ${props =>
    props.checked &&
    css`
      background-color: ${getColor('blue100')};
      border-color: ${getColor('blue100')};

      &::after {
        opacity: 1;
      }
    `}

  ${props =>
    props.checked &&
    props.readOnly &&
    css`
      background-color: ${getColor('blue20')};
      border-color: ${getColor('blue40')};

      &::after {
        background-color: ${getColor('blue40')};
      }
    `}

  ${props =>
    !props.checked &&
    props.readOnly &&
    css`
      background-color: ${getColor('grey60')};
      border-color: ${getColor('grey100')};
    `}

  ${props =>
    props.readOnly &&
    css`
      cursor: default;
    `}
`;

const LabelContainer = styled.label<{readOnly: boolean} & AkeneoThemedProps>`
  color: ${getColor('grey140')};
  font-weight: 400;
  font-size: ${getFontSize('big')};
  padding-left: 10px;
  max-width: 100%;
  cursor: pointer;

  ${props =>
    props.readOnly &&
    css`
      color: ${getColor('grey100')};
      cursor: default;
    `}
`;

const RadioGroupContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

type RadioProps = Override<
  HTMLAttributes<HTMLDivElement>,
  {
    /**
     * State of the Radio.
     */
    checked: boolean;

    /**
     * Displays the value of the input, but does not allow changes.
     */
    readOnly?: boolean;

    /**
     * The handler called when the user selects the Radio. It is not called when the Radio is already selected.
     */
    onChange?: (event: SyntheticEvent) => void;

    /**
     * Label of the Radio.
     */
    children?: ReactNode;
  }
>;

/**
 * Radios are used when users must choose exactly one option from a short list of mutually exclusive options.
 */
const RadioComponent = React.forwardRef<HTMLDivElement, RadioProps>(
  (
    {
      checked = false,
      onChange,
      readOnly = false,
      children,
      title,
      'aria-label': ariaLabel,
      tabIndex,
      ...rest
    }: RadioProps,
    forwardedRef: Ref<HTMLDivElement>
  ): React.ReactElement => {
    const radioId = useId('radio_');
    const labelId = useId('label_');

    const handleChange = (event: SyntheticEvent) => {
      if (!onChange || readOnly || checked) return;

      onChange(event);
      event.preventDefault();
      event.stopPropagation();
    };
    const ref = useShortcut(Key.Space, handleChange, forwardedRef);
    const forProps = children
      ? {
          'aria-labelledby': labelId,
          id: radioId,
        }
      : {};

    return (
      <Container {...rest}>
        <RadioCircle
          checked={checked}
          readOnly={readOnly}
          title={title}
          role="radio"
          ref={ref}
          aria-checked={checked}
          aria-disabled={readOnly}
          tabIndex={undefined !== tabIndex ? tabIndex : readOnly ? -1 : 0}
          onClick={handleChange}
          aria-label={ariaLabel}
          {...forProps}
        />
        {children ? (
          <LabelContainer onClick={handleChange} id={labelId} readOnly={readOnly} htmlFor={radioId}>
            {children}
          </LabelContainer>
        ) : null}
      </Container>
    );
  }
);

type RadioGroupProps = HTMLAttributes<HTMLDivElement>;

const NEXT_RADIO_KEYS: string[] = [Key.ArrowDown, Key.ArrowRight];
const PREVIOUS_RADIO_KEYS: string[] = [Key.ArrowUp, Key.ArrowLeft];

/**
 * Groups related Radios, and announces them as a single choice to assistive technologies.
 * The arrow keys move the selection from one Radio to the next one.
 */
const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({children, onKeyDown, ...rest}: RadioGroupProps, forwardedRef: Ref<HTMLDivElement>) => {
    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);

      const direction = NEXT_RADIO_KEYS.includes(event.key) ? 1 : PREVIOUS_RADIO_KEYS.includes(event.key) ? -1 : 0;
      const currentRadio = (event.target as HTMLElement).closest<HTMLElement>('[role="radio"]');
      if (0 === direction || null === currentRadio) return;

      const radios = Array.from(
        event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]:not([aria-disabled="true"])')
      );
      const nextRadio = radios[(radios.indexOf(currentRadio) + direction + radios.length) % radios.length];
      if (undefined === nextRadio) return;

      event.preventDefault();
      nextRadio.focus();
      nextRadio.click();
    };

    return (
      <RadioGroupContainer role="radiogroup" ref={forwardedRef} onKeyDown={handleKeyDown} {...rest}>
        {children}
      </RadioGroupContainer>
    );
  }
);

RadioComponent.displayName = 'Radio';
RadioGroup.displayName = 'Radio.Group';

const Radio = Object.assign(RadioComponent, {Group: RadioGroup});

export {Radio};
