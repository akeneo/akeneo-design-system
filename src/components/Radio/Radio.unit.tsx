import React from 'react';
import {fireEvent, render, screen} from '../../storybook/test-util';
import {Radio} from './Radio';

test('it calls onChange handler when user clicks on an unselected radio', () => {
  const onChange = jest.fn();
  render(
    <Radio checked={false} onChange={onChange}>
      Specific groups
    </Radio>
  );

  fireEvent.click(screen.getByText('Specific groups'));

  expect(onChange).toBeCalledTimes(1);
});

test('it calls onChange handler when user clicks on the radio button itself', () => {
  const onChange = jest.fn();
  render(
    <Radio checked={false} onChange={onChange}>
      Specific groups
    </Radio>
  );

  fireEvent.click(screen.getByRole('radio'));

  expect(onChange).toBeCalledTimes(1);
});

test('it calls onChange handler when user presses space on an unselected radio', () => {
  const onChange = jest.fn();
  render(
    <Radio checked={false} onChange={onChange}>
      Specific groups
    </Radio>
  );

  fireEvent.keyDown(screen.getByRole('radio'), {key: ' ', code: 'Space'});

  expect(onChange).toBeCalledTimes(1);
});

test('it does not call onChange handler when the radio is already selected', () => {
  const onChange = jest.fn();
  render(
    <Radio checked={true} onChange={onChange}>
      Specific groups
    </Radio>
  );

  fireEvent.click(screen.getByText('Specific groups'));

  expect(onChange).not.toBeCalled();
});

test('it does not call onChange handler when read-only', () => {
  const onChange = jest.fn();
  render(
    <Radio checked={false} readOnly={true} onChange={onChange}>
      Specific groups
    </Radio>
  );

  fireEvent.click(screen.getByText('Specific groups'));

  expect(onChange).not.toBeCalled();
});

test('it does not fail when clicked without onChange handler', () => {
  render(<Radio checked={false}>Specific groups</Radio>);

  expect(() => fireEvent.click(screen.getByText('Specific groups'))).not.toThrow();
});

test('it exposes its state to assistive technologies', () => {
  const {rerender} = render(<Radio checked={true}>All groups</Radio>);
  expect(screen.getByRole('radio', {name: 'All groups'})).toHaveAttribute('aria-checked', 'true');

  rerender(<Radio checked={false}>All groups</Radio>);
  expect(screen.getByRole('radio', {name: 'All groups'})).toHaveAttribute('aria-checked', 'false');
});

test('it is not focusable when read-only', () => {
  render(
    <Radio checked={false} readOnly={true}>
      All groups
    </Radio>
  );

  expect(screen.getByRole('radio')).toHaveAttribute('tabindex', '-1');
});

test('it lets the caller override the tab index', () => {
  render(
    <Radio checked={false} tabIndex={3}>
      All groups
    </Radio>
  );

  expect(screen.getByRole('radio')).toHaveAttribute('tabindex', '3');
});

test('it can be rendered without label', () => {
  render(<Radio checked={false} aria-label="All groups" title="All groups" />);

  expect(screen.getByRole('radio', {name: 'All groups'})).toBeInTheDocument();
});

test('Radio supports forwardRef', () => {
  const ref = {current: null};

  render(<Radio ref={ref} checked={false} />);
  expect(ref.current).not.toBe(null);
});

test('Radio supports ...rest props', () => {
  render(<Radio checked={false} data-testid="my_value" />);
  expect(screen.getByTestId('my_value')).toBeInTheDocument();
});

test('it groups radios in a radio group', () => {
  render(
    <Radio.Group aria-label="Permission scope">
      <Radio checked={true}>All groups</Radio>
      <Radio checked={false}>Specific groups</Radio>
    </Radio.Group>
  );

  expect(screen.getByRole('radiogroup', {name: 'Permission scope'})).toBeInTheDocument();
  expect(screen.getAllByRole('radio')).toHaveLength(2);
});

test('Radio.Group supports forwardRef', () => {
  const ref = {current: null};

  render(<Radio.Group ref={ref} />);
  expect(ref.current).not.toBe(null);
});

const renderThreeRadios = (checkedIndex: number | null, onChanges: jest.Mock[] = [jest.fn(), jest.fn(), jest.fn()]) => {
  render(
    <Radio.Group aria-label="Scope">
      <Radio checked={0 === checkedIndex} onChange={onChanges[0]}>
        First
      </Radio>
      <Radio checked={1 === checkedIndex} onChange={onChanges[1]}>
        Second
      </Radio>
      <Radio checked={2 === checkedIndex} onChange={onChanges[2]}>
        Third
      </Radio>
    </Radio.Group>
  );

  return onChanges;
};

test.each([
  ['ArrowDown', 1, 2],
  ['ArrowRight', 1, 2],
  ['ArrowUp', 1, 0],
  ['ArrowLeft', 1, 0],
  ['ArrowDown', 2, 0],
  ['ArrowUp', 0, 2],
])('it selects the next radio when the user presses %s', (key, fromIndex, toIndex) => {
  const onChanges = renderThreeRadios(fromIndex);
  const radios = screen.getAllByRole('radio');

  radios[fromIndex].focus();
  fireEvent.keyDown(radios[fromIndex], {key});

  expect(onChanges[toIndex]).toBeCalledTimes(1);
  expect(radios[toIndex]).toHaveFocus();
});

test('it ignores the other keys in a radio group', () => {
  const onChanges = renderThreeRadios(0);

  fireEvent.keyDown(screen.getAllByRole('radio')[0], {key: 'a'});

  onChanges.forEach(onChange => expect(onChange).not.toBeCalled());
});

test('it ignores the arrow keys pressed outside of the radios', () => {
  const onChanges = renderThreeRadios(0);

  fireEvent.keyDown(screen.getByRole('radiogroup'), {key: 'ArrowDown'});

  onChanges.forEach(onChange => expect(onChange).not.toBeCalled());
});

test('it skips the read-only radios when moving with the arrow keys', () => {
  const onChanges = [jest.fn(), jest.fn(), jest.fn()];
  render(
    <Radio.Group aria-label="Scope">
      <Radio checked={true} onChange={onChanges[0]}>
        First
      </Radio>
      <Radio checked={false} readOnly={true} onChange={onChanges[1]}>
        Second
      </Radio>
      <Radio checked={false} onChange={onChanges[2]}>
        Third
      </Radio>
    </Radio.Group>
  );

  fireEvent.keyDown(screen.getAllByRole('radio')[0], {key: 'ArrowDown'});

  expect(onChanges[1]).not.toBeCalled();
  expect(onChanges[2]).toBeCalledTimes(1);
});

test('it does nothing with the arrow keys when every radio of the group is read-only', () => {
  const onChange = jest.fn();
  render(
    <Radio.Group aria-label="Scope">
      <Radio checked={true} readOnly={true} onChange={onChange}>
        First
      </Radio>
      <Radio checked={false} readOnly={true} onChange={onChange}>
        Second
      </Radio>
    </Radio.Group>
  );

  fireEvent.keyDown(screen.getAllByRole('radio')[0], {key: 'ArrowDown'});

  expect(onChange).not.toBeCalled();
});

test('it still calls the key down handler of the radio group', () => {
  const onKeyDown = jest.fn();
  render(
    <Radio.Group aria-label="Scope" onKeyDown={onKeyDown}>
      <Radio checked={true}>First</Radio>
    </Radio.Group>
  );

  fireEvent.keyDown(screen.getByRole('radio'), {key: 'a'});

  expect(onKeyDown).toBeCalledTimes(1);
});
