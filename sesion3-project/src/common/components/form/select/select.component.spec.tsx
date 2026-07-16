import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { SelectComponent } from './select.component';
import userEvent from '@testing-library/user-event';
import { Form, Formik } from 'formik';

const renderWithFormik = (component, initialValues) =>
  render(
    <Formik initialValues={initialValues} onSubmit={console.log}>
      {() => <Form>{component}</Form>}
    </Formik>
  );

describe('SelectComponent specs', () => {
  it('should render a select element when it feeds required props and three items', () => {
    // Arrange
    const props: React.ComponentProps<typeof SelectComponent> = {
      items: [
        { id: '1', name: 'Item 1' },
        { id: '2', name: 'Item 2' },
        { id: '3', name: 'Item 3' },
      ],
      label: 'Test label',
      value: '',
    };
    // Act
    render(<SelectComponent {...props} />);

    const selectElement = screen.getByRole('combobox');
    // Assert
    expect(selectElement).toBeInTheDocument();
  });
  it('should render a menu with three item when it clicks on select element', async () => {
    // Arrange
    const props: React.ComponentProps<typeof SelectComponent> = {
      items: [
        { id: '1', name: 'Item 1' },
        { id: '2', name: 'Item 2' },
        { id: '3', name: 'Item 3' },
      ],
      label: 'Test label',
      value: '',
    };

    // Act
    render(<SelectComponent {...props} />);

    const selectElement = screen.getByRole('combobox', { name: 'Test label' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    await userEvent.click(selectElement);
    const menuElement = screen.getByRole('listbox');
    const items = screen.getAllByRole('option');

    // Assert
    expect(menuElement).toBeInTheDocument();
    expect(items).toHaveLength(3);
  });
  it('should calls onChange method with value equals 2 when it clicks on second item', async () => {
    // Arrange
    const props: React.ComponentProps<typeof SelectComponent> = {
      items: [
        { id: '1', name: 'Item 1' },
        { id: '2', name: 'Item 2' },
        { id: '3', name: 'Item 3' },
      ],
      label: 'Test label',
      value: '',
      onChange: vi.fn(),
    };

    // Act
    render(<SelectComponent {...props} />);

    const selectElement = screen.getByRole('combobox', { name: 'Test label' });
    await userEvent.click(selectElement);
    const items = screen.getAllByRole('option');
    await userEvent.click(items[1]);

    // Assert
    expect(props.onChange).toHaveBeenCalledWith(
      expect.objectContaining({ target: { value: '2' } }),
      expect.anything()
    );
  });
  it('should update selected item when it clicks on third item using Formik', async () => {
    // Arrange
    const props: React.ComponentProps<typeof SelectComponent> = {
      items: [
        { id: '1', name: 'Item 1' },
        { id: '2', name: 'Item 2' },
        { id: '3', name: 'Item 3' },
      ],
      label: 'Test label',
      name: 'selectedItem',
    };

    // Act
    renderWithFormik(<SelectComponent {...props} />, { selectedItem: '1' });

    const selectElement = screen.getByRole('combobox');
    expect(selectElement).toHaveTextContent('Item 1');

    await userEvent.click(selectElement);
    const items = screen.getAllByRole('option');
    await userEvent.click(items[2]);
    expect(selectElement).toHaveTextContent('Item 3');
  });
});
