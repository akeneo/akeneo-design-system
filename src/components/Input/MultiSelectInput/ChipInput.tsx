import React, {ClipboardEvent, Ref, useEffect} from 'react';
import styled from 'styled-components';
import {CloseIcon} from '../../../icons/CloseIcon';
import {LockIcon} from '../../../icons/LockIcon';
import {AkeneoThemedProps, getColor, getFontSize} from '../../../theme/theme';
import {IconButton} from '../../IconButton/IconButton';
import {useBooleanState} from '../../../hooks/useBooleanState';
import {useShortcut} from '../../../hooks/useShortcut';
import {useTheme} from '../../../hooks/useTheme';
import {Key} from '../../../shared/key';

const Container = styled.ul<AkeneoThemedProps & {$readOnly?: boolean; $invalid?: boolean}>`
  border: 1px solid ${({$invalid}) => ($invalid ? getColor('red', 100) : getColor('grey', 80))};
  border-radius: 2px;
  padding: 4px 30px 4px 4px;
  display: flex;
  flex-wrap: wrap;
  min-height: 40px;
  gap: 5px;
  box-sizing: border-box;
  background: ${({$readOnly}) => ($readOnly ? getColor('grey', 20) : getColor('white'))};
  position: relative;
  margin: 0;
  max-height: 440px;
  overflow-y: auto;
  &:focus-within {
    box-shadow: 0 0 0 2px ${getColor('blue', 40)};
  }
`;

const Chip = styled.li<
  AkeneoThemedProps & {$isSelected?: boolean; $readOnly?: boolean; $isErrored?: boolean; $isLocked?: boolean}
>`
  list-style-type: none;
  padding: 3px;
  border: 1px ${({$isErrored}) => ($isErrored ? getColor('red', 80) : getColor('grey', 80))} solid;
  background-color: ${({$isSelected, $isErrored}) =>
    $isErrored ? getColor('red', 20) : $isSelected ? getColor('grey', 40) : getColor('grey', 20)};
  display: flex;
  align-items: center;
  height: 30px;
  max-width: 100%;
  box-sizing: border-box;
  color: ${({$readOnly, $isErrored, $isLocked}) =>
    $isErrored ? getColor('red', 100) : $readOnly || $isLocked ? getColor('grey', 100) : getColor('grey', 140)};
`;

const ChipLabel = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Input = styled.input`
  width: 100%;
  height: 100%;
  border: 0;
  outline: 0;
  color: ${getColor('grey', 120)};
  background-color: transparent;
  font-size: ${getFontSize('default')};

  &::placeholder {
    opacity: 1;
    color: ${getColor('grey', 100)};
  }
`;

const InputContainer = styled.li<AkeneoThemedProps>`
  list-style-type: none;
  color: ${getColor('grey', 120)};
  border: 0;
  flex: 1;
  padding: 0;
  align-items: center;
  display: flex;

  :first-child > ${Input} {
    padding-left: 11px;
  }
`;

const ReadOnlyIcon = styled(LockIcon)`
  position: absolute;
  right: 0;
  top: 0;
  margin: 11px;
  color: ${getColor('grey', 100)};
`;

const LockedValueIcon = styled(LockIcon)`
  padding-right: 5px;
`;

const RemoveButton = styled(IconButton)<AkeneoThemedProps & {$isErrored: boolean}>`
  background-color: transparent;
  margin-left: -3px;
  margin-right: 1px;
  color: ${({$isErrored}) => ($isErrored ? getColor('red', 100) : getColor('grey', 100))};
`;

type ChipValue = {
  code: string;
  label: string;
};

type ChipInputProps = {
  id?: string;
  value: ChipValue[];
  invalidValue: string[];
  invalid?: boolean;
  placeholder?: string;
  readOnly?: boolean;
  searchValue: string;
  removeLabel: string;
  onRemove: (chipCode: string) => void;
  onSearchChange: (searchValue: string) => void;
  onPaste?: (event: ClipboardEvent<HTMLInputElement>) => void;
  onFocus?: () => void;
  lockedValues?: string[];
  'aria-labelledby'?: string;
  'aria-label'?: string;
};

const ChipInput = React.forwardRef<HTMLInputElement, ChipInputProps>(
  (
    {
      id,
      value,
      invalidValue,
      invalid,
      readOnly,
      placeholder,
      searchValue,
      removeLabel,
      onRemove,
      onSearchChange,
      onPaste,
      onFocus,
      lockedValues,
      'aria-labelledby': ariaLabelledby,
      'aria-label': ariaLabel,
    }: ChipInputProps,
    forwardedRef: Ref<HTMLInputElement>
  ) => {
    const theme = useTheme();
    const [isLastSelected, selectLast, unselectLast] = useBooleanState();

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => onSearchChange(event.target.value);

    const handleBackspace = () => {
      if ('' !== searchValue || 0 === value.length) {
        return;
      }

      if (isLastSelected) {
        onRemove(value[value.length - 1].code);
      } else {
        selectLast();
      }
    };

    useEffect(() => {
      unselectLast();
    }, [value, searchValue]);

    useShortcut(Key.Backspace, handleBackspace, forwardedRef);

    return (
      <Container $invalid={invalid} $readOnly={readOnly}>
        {value.map((chip, index) => (
          <Chip
            key={chip.code}
            title={chip.label}
            $readOnly={readOnly}
            $isLocked={lockedValues?.includes(chip.code)}
            $isErrored={invalidValue.includes(chip.code)}
            $isSelected={index === value.length - 1 && isLastSelected}
          >
            {!readOnly && !lockedValues?.includes(chip.code) && (
              <RemoveButton
                title={removeLabel}
                ghost="borderless"
                size="small"
                level="tertiary"
                icon={<CloseIcon color={invalidValue.includes(chip.code) ? theme.color.red100 : theme.color.grey100} />}
                onClick={() => onRemove(chip.code)}
                $isErrored={invalidValue.includes(chip.code)}
              />
            )}
            {lockedValues?.includes(chip.code) && <LockedValueIcon size={16} />}
            <ChipLabel>{chip.label}</ChipLabel>
          </Chip>
        ))}
        <InputContainer>
          <Input
            type="text"
            id={id}
            value={searchValue}
            ref={forwardedRef}
            placeholder={value.length === 0 ? placeholder : undefined}
            onChange={handleChange}
            onPaste={onPaste}
            onBlur={unselectLast}
            aria-invalid={invalid}
            aria-labelledby={ariaLabelledby}
            aria-label={ariaLabel}
            readOnly={readOnly}
            disabled={readOnly}
            onFocus={onFocus}
          />
          {readOnly && <ReadOnlyIcon size={16} />}
        </InputContainer>
      </Container>
    );
  }
);

export {ChipInput};
export type {ChipValue};
