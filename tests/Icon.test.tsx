import React from 'react';
import { SmileFilled, SmileTwoTone } from '@ant-design/icons';
import { Icon } from '../src';
import { render } from '@testing-library/react';

describe('Form', () => {
  it('work', () => {
    const { container } = render(<Icon type="smile" />);
    expect(container).toMatchSnapshot();
  });

  it('uses theme suffix from type name', () => {
    const { container: fillContainer } = render(<Icon type="smile-fill" />);
    const { container: expectedFill } = render(<SmileFilled />);
    expect(fillContainer.querySelector('svg')?.innerHTML).toBe(
      expectedFill.querySelector('svg')?.innerHTML,
    );

    const { container: twoToneContainer } = render(<Icon type="smile-twotone" />);
    const { container: expectedTwoTone } = render(<SmileTwoTone />);
    expect(twoToneContainer.querySelector('svg')?.innerHTML).toBe(
      expectedTwoTone.querySelector('svg')?.innerHTML,
    );
  });

  it('ignores theme prop when type name already specifies a theme', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const { container } = render(<Icon type="smile-fill" theme="outlined" />);
    const { container: expectedFill } = render(<SmileFilled />);
    expect(container.querySelector('svg')?.innerHTML).toBe(
      expectedFill.querySelector('svg')?.innerHTML,
    );
    errorSpy.mockRestore();
  });
});
