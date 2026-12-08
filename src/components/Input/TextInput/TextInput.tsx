import React, {
  ChangeEvent,
  cloneElement,
  forwardRef,
  InputHTMLAttributes,
  isValidElement,
  Ref,
  useCallback,
  useRef,
} from 'react';
import styled, {css} from 'styled-components';
import {InputProps} from '../common/InputProps';
import {LockIcon} from '../../../icons/LockIcon';
import {Override} from '../../../shared/override';
import {Key} from '../../../shared/key';
import {AkeneoThemedProps, getColor, getFontSize} from '../../../theme/theme';
import {useShortcut} from '../../../hooks/useShortcut';
import {IconButton, IconButtonProps} from '../../IconButton/IconButton';

const TextInputContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
`;

type Variant = 'default' | 'warning' | 'error';

const variantColors: Record<Variant, string> = {
  default: 'grey100',
  warning: 'yellow140',
  error: 'red100',
};

const ACTION_CONTAINER_MARGIN = 8;
const ACTION_WIDTH = 24;
const GAP_BEFORE_ACTIONS = 3;

const paddingRight = ({$readOnly, $actionCount = 0}: {$readOnly?: boolean; $actionCount?: number}) => {
  if ($actionCount > 0) return `${ACTION_CONTAINER_MARGIN + $actionCount * ACTION_WIDTH + GAP_BEFORE_ACTIONS}px`;

  return $readOnly ? '35px' : '15px';
};

const Input = styled.input<
  {$readOnly?: boolean; $invalid?: boolean; $actionCount?: number; $isValueHidden?: boolean} & AkeneoThemedProps
>`
  width: 100%;
  height: 40px;
  border: 1px solid ${({$invalid}) => ($invalid ? getColor('red', 100) : getColor('grey', 80))};
  border-radius: 2px;
  box-sizing: border-box;
  background: ${({$readOnly}) => ($readOnly ? getColor('grey', 20) : getColor('white'))};
  color: ${({$readOnly, $isValueHidden}) =>
    $isValueHidden ? 'transparent' : $readOnly ? getColor('grey', 100) : getColor('grey', 140)};
  font-size: ${getFontSize('default')};
  line-height: 40px;
  padding: 0 ${paddingRight} 0 15px;
  outline-style: none;
  cursor: ${({$readOnly}) => ($readOnly ? 'not-allowed' : 'auto')};
  ${({$readOnly}) =>
    $readOnly &&
    css`
      overflow: hidden;
      text-overflow: ellipsis;
    `}
  &:focus-within {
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

  ${TextInputContainer}:focus-within & {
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

const CharacterLeftLabel = styled.div<{$variant: Variant}>`
  font-size: ${getFontSize('small')};
  align-self: flex-end;
  color: ${({$variant}) => getColor(variantColors[$variant])};
`;

const ActionContainer = styled.div`
  position: absolute;
  right: 0;
  top: 0;
  margin: ${ACTION_CONTAINER_MARGIN}px;
  color: ${getColor('grey', 100)};
`;

type TextInputProps = Override<
  Override<InputHTMLAttributes<HTMLInputElement>, InputProps<string>>,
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
     * Value of the input.
     */
    value?: string;

    /**
     * Placeholder displayed when the input is empty.
     */
    placeholder?: string;

    /**
     * Defines if the input is valid on not.
     */
    invalid?: boolean;

    /**
     * Label displayed under the field to display the remaining character counter.
     */
    characterLeftLabel?: string;

    /**
     * Callback called when the user hit enter on the field.
     */
    onSubmit?: () => void;

    /**
     * Color of the characterLeftLabel
     */
    characterLeftLabelVariant?: Variant;

    /**
     * Hide the input value.
     */
    isValueHidden?: boolean;

    /**
     * Allows text highlights (e.g. tinting the occurrences of a searched text)
     * to be painted over the displayed value.
     */
    highlightable?: boolean;
  }
>;

/**
 * The TextInput component allows the user to enter content and data when the expected input is a single line of text.
 */
const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      invalid,
      onChange,
      readOnly,
      characterLeftLabel,
      onSubmit,
      children,
      characterLeftLabelVariant = 'default',
      highlightable = false,
      ...rest
    }: TextInputProps,
    forwardedRef: Ref<HTMLInputElement>
  ) => {
    const internalRef = useRef<HTMLInputElement | null>(null);
    forwardedRef = forwardedRef ?? internalRef;
    const handleChange = useCallback(
      (event: ChangeEvent<HTMLInputElement>) => {
        if (!readOnly && onChange) onChange(event.currentTarget.value);
      },
      [readOnly, onChange]
    );

    const handleEnter = () => {
      !readOnly && onSubmit?.();
    };
    useShortcut(Key.Enter, handleEnter, forwardedRef);

    const actions = React.Children.map(children, child => {
      if (isValidElement<IconButtonProps>(child) && IconButton === child.type) {
        return cloneElement(child, {
          level: 'tertiary',
          ghost: 'borderless',
          size: 'small',
        });
      }

      return null;
    });

    return (
      <TextInputContainer>
        <Input
          ref={forwardedRef}
          onChange={handleChange}
          type="text"
          readOnly={readOnly}
          disabled={readOnly}
          aria-invalid={invalid}
          $invalid={invalid}
          title={rest.value}
          $readOnly={readOnly}
          $isValueHidden={rest.isValueHidden}
          $actionCount={actions?.length}
          {...rest}
        />
        {highlightable && !rest.isValueHidden && (
          <ValueMirror
            aria-hidden={true}
            className={rest.className}
            $readOnly={readOnly}
            $actionCount={actions?.length}
          >
            {rest.value}
          </ValueMirror>
        )}
        {actions && <ActionContainer>{actions}</ActionContainer>}
        {readOnly && <ReadOnlyIcon size={16} />}
        {characterLeftLabel && (
          <CharacterLeftLabel $variant={characterLeftLabelVariant}>{characterLeftLabel}</CharacterLeftLabel>
        )}
      </TextInputContainer>
    );
  }
);

export {TextInput};
export type {TextInputProps};
