import * as calculator from './calculator';
import * as business from './business';

vi.mock('./business');

describe('calculator specs', () => {
  describe('add', () => {
    it('should return 4 when passing A equals 2 and B equals 2', () => {
      // Arrange
      const a = 2;
      const b = 2;

      // Act
      const result = calculator.add(a, b);

      // Assert
      expect(result).toEqual(4);
    });

    it('should call isLowerThan passing A equals 2 and B equals 2 ', () => {
      // Arrange
      const a = 2;
      const b = 2;
      // Stub
      vi.spyOn(business, 'isLowerThan').mockImplementation((result) => {
        console.log(`This is a stub for isLowerThan with result: ${result}`);
      });
      vi.spyOn(business, 'max', 'get').mockReturnValue(7);

      // Act
      calculator.add(a, b);

      // Assert
      expect(business.isLowerThan).toHaveBeenCalled();
      expect(business.isLowerThan).toHaveBeenCalledWith(4, 7);
    });
    it('should call original isLowerThan', () => {
      // Arrange
      const a = 1;
      const b = 2;

      // Act
      const result = calculator.add(a, b);

      // Assert
      expect(result).toEqual(3);
    });
  });
});
