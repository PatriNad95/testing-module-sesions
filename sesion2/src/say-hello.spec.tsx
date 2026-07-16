import { render, screen } from '@testing-library/react';
import { SayHello } from './say-hello.js';
import React from 'react';

describe('SayHello component specs', () => {
  it.skip('should display the person name', () => {
    // Arrange
    const person = 'John Doe';
    // Act

    const { getByText } = render(<SayHello person={person} />);
    // Assert
    const element = getByText(`Hello John Doe`);
    expect(element).not.toBeNull();
    expect(element.tagName).toBe('H1');
  });
  it.skip('should display the person name with screen', () => {
    // Arrange
    const person = 'John Doe';
    // Act

    render(<SayHello person={person} />);
    // Assert
    const element = screen.getByText(`Hello John Doe`);
    expect(element).not.toBeNull();
    expect(element.tagName).toBe('H1');
  });
  it('should display the person name with screen', () => {
    // Arrange
    const person = 'John Doe';
    // Act

    render(<SayHello person={person} />);
    // Assert
    const element = screen.getByRole('heading', {
      level: 1,
      name: `Hello John Doe`,
    });
    expect(element).not.toBeNull();
    expect(element.tagName).toBe('H1');
  });

  it('should display the person name 2', () => {
    // Arrange
    const person = 'John Doe';
    // Act

    const { asFragment } = render(<SayHello person={person} />);
    // Assert
    expect(asFragment()).toMatchSnapshot();
  });
  it('should display the person name using inline snapshot', () => {
    // Arrange
    const person = 'John Doe';
    // Act

    const { asFragment } = render(<SayHello person={person} />);
    // Assert
    expect(asFragment()).toMatchInlineSnapshot(`
      <DocumentFragment>
        <h1>
          Hello 
          <strong>
            John Doe
          </strong>
        </h1>
      </DocumentFragment>
    `);
  });
  it.skip('should display the person name using jest-dom', () => {
    // Arrange
    const person = 'John Doe';
    // Act

    const { getByText } = render(<SayHello person={person} />);
    // Assert
    const element = getByText(`Hello John Doe`);
    expect(element).toBeInTheDocument();
  });
  it('should display the person name using jest-dom', () => {
    // Arrange
    const person = 'John Doe';
    // Act

    render(<SayHello person={person} />);
    // Assert
    const element = screen.getByRole('heading');
    expect(element).toBeInTheDocument();
  });
});
