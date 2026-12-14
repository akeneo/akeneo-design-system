import React, {isValidElement, KeyboardEvent, ReactNode, Ref, SyntheticEvent, useCallback, useRef} from 'react';
import styled, {css} from 'styled-components';
import {AkeneoThemedProps, getColor} from '../../../theme/theme';
import {Image} from '../../../components/Image/Image';
import {Checkbox} from '../../../components/Checkbox/Checkbox';
import {Link} from '../../../components/Link/Link';
import {Key} from '../../../shared/key';
import {Override} from '../../../shared/override';
import {LockIcon} from '../../../icons/LockIcon';
import {Surtitle} from '../Surtitle/Surtitle';
import {Subtitle} from '../Subtitle/Subtitle';

const ItemLabel = styled.span`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
`;

const sizeMap = {
  default: 34,
  big: 44,
  bigger: 64,
};

type SIZE = keyof typeof sizeMap;

const ITEM_SELECTOR = '[data-dropdown-item]';
const NAVIGABLE_ITEM_SELECTOR = `${ITEM_SELECTOR}:not([aria-disabled="true"])`;

const ItemContainer = styled.div<
  {$size: SIZE; disabled: boolean; $isActive: boolean; $italicWhenActive: boolean} & AkeneoThemedProps
>`
  background: ${getColor('white')};
  height: ${({$size}: {$size: SIZE}) => sizeMap[$size]}px;
  line-height: ${({$size}: {$size: SIZE}) => sizeMap[$size]}px;
  margin: 0 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  outline-style: none;
  cursor: pointer;
  white-space: nowrap;
  ${({$size}) =>
    $size === 'bigger' &&
    css`
      &:not(:last-child) {
        border-bottom: 1px solid ${getColor('grey', 80)};
      }
    `}

  /* :focus-visible rather than :focus: the ring shows for keyboard navigation, and not on the item the overlay
     focuses when it opens from a pointer click, where it read as a selection the user never made. */
  &:focus-visible {
    outline: none;
    box-shadow: inset 0 0 0 2px ${getColor('blue', 40)};
  }

  ${({disabled}) =>
    disabled
      ? css`
          cursor: not-allowed;
          color: ${getColor('grey', 100)};
        `
      : css`
          cursor: pointer;
          color: ${getColor('grey', 120)};
          a {
            color: ${getColor('grey', 120)};
          }

          &:hover a,
          &:hover {
            background: ${getColor('grey', 20)};
            color: ${getColor('grey', 140)};
          }
          &:active a,
          &:active {
            color: ${getColor('grey', 140)};
          }
        `}

  ${({$isActive, $italicWhenActive}) =>
    $isActive &&
    css`
      color: ${getColor('brand', 100)};
      font-style: ${$italicWhenActive ? 'italic' : 'normal'};
      font-weight: 700;
    `}
`;

type ItemProps = Override<
  React.HTMLAttributes<HTMLDivElement>,
  {
    /**
     * Whether or not the item is disabled.
     */
    disabled?: boolean;

    /**
     * Define if the item is currently active.
     */
    isActive?: boolean;

    /**
     * Whether the active item is set in italics, on top of bold brand purple. Defaults to true.
     */
    italicWhenActive?: boolean;

    /**
     * The content of the item.
     */
    children: ReactNode;
  }
>;

const Item = React.forwardRef<HTMLDivElement, ItemProps>(
  (
    {
      children,
      onKeyDown,
      disabled = false,
      isActive = false,
      italicWhenActive = true,
      onClick,
      title,
      ...rest
    }: ItemProps,
    forwardedRef: Ref<HTMLDivElement>
  ): React.ReactElement => {
    let hasImageChild = false;
    let hasSurtitleChild = false;

    const actionableRef = useRef<HTMLAnchorElement>(null);
    const handleClick = useCallback(
      (event: SyntheticEvent) => {
        if (disabled) return;

        if (null !== actionableRef.current && actionableRef.current !== event.target) {
          actionableRef.current.click();
        } else if (undefined !== onClick) {
          onClick(event as React.MouseEvent<HTMLDivElement, MouseEvent>);
        }
      },
      [disabled]
    );
    const handleKeyDown = useCallback(
      (event: KeyboardEvent<HTMLDivElement>) => {
        if (Key.Enter === event.key || Key.Space === event.key) {
          event.preventDefault();
          handleClick(event);
          return;
        }

        onKeyDown && onKeyDown(event);
      },
      [onKeyDown, handleClick]
    );

    const decoratedChildren = React.Children.map(children, child => {
      if (typeof child === 'string') {
        return (
          <>
            <ItemLabel title={title ? undefined : child}>{child}</ItemLabel>
            {disabled && <LockIcon size={18} />}
          </>
        );
      }

      // Change size of Image children
      if (isValidElement(child) && child.type === Image) {
        hasImageChild = true;

        return React.cloneElement(child as any, {
          width: 34,
          height: 34,
        });
      }

      // Transmit onClick and space and enter to Link children
      if (isValidElement(child) && child.type === Link) {
        return (
          <>
            <ItemLabel>
              {React.cloneElement(child as any, {
                ref: actionableRef,
                decorated: false,
                disabled,
                tabIndex: -1,
              })}
            </ItemLabel>
            {disabled && <LockIcon size={18} />}
          </>
        );
      }

      // Same for Checkboxes
      if (isValidElement(child) && child.type === Checkbox) {
        return React.cloneElement(child as any, {
          ref: actionableRef,
          readOnly: disabled,
          tabIndex: -1,
        });
      }

      if (isValidElement(child) && (child.type === Surtitle || child.type === Subtitle)) {
        hasSurtitleChild = true;
      }

      return child;
    });

    let size: SIZE = 'default';
    if (hasImageChild || hasSurtitleChild) size = 'big';
    if (hasImageChild && hasSurtitleChild) size = 'bigger';

    return (
      <ItemContainer
        $size={size}
        tabIndex={null === actionableRef.current && !disabled ? 0 : -1}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        aria-disabled={disabled}
        data-dropdown-item
        $isActive={isActive}
        $italicWhenActive={italicWhenActive}
        title={title}
        {...rest}
        ref={forwardedRef}
      >
        {decoratedChildren}
      </ItemContainer>
    );
  }
);

export {Item, ItemLabel, ITEM_SELECTOR, NAVIGABLE_ITEM_SELECTOR};
