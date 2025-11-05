const { validateSerialNumber, validateEcid } = require('../script.js');

describe('Form Validation', () => {
  describe('validateSerialNumber', () => {
    test('should validate correct serial numbers', () => {
      expect(validateSerialNumber('F123456789ABCDEF')).toBe(true);
      expect(validateSerialNumber('1234567890123456')).toBe(true);
      expect(validateSerialNumber('ABCDEF1234567890')).toBe(true);
    });

    test('should reject invalid serial numbers', () => {
      expect(validateSerialNumber('')).toBe(false);
      expect(validateSerialNumber('123')).toBe(false);
      expect(validateSerialNumber('123456789')).toBe(false);
      expect(validateSerialNumber('INVALID@#$%')).toBe(false);
      expect(validateSerialNumber('123456789012345678901234567890')).toBe(false);
    });
  });

  describe('validateEcid', () => {
    test('should validate correct ECID', () => {
      expect(validateEcid('0123456789ABCDEF')).toBe(true);
      expect(validateEcid('FEDCBA9876543210')).toBe(true);
      expect(validateEcid('1234567890abcdef')).toBe(true);
    });

    test('should reject invalid ECID', () => {
      expect(validateEcid('')).toBe(false);
      expect(validateEcid('123')).toBe(false);
      expect(validateEcid('123456789012345')).toBe(false);
      expect(validateEcid('12345678901234567')).toBe(false);
      expect(validateEcid('INVALID@#$%')).toBe(false);
      expect(validateEcid('gggggggggggggggg')).toBe(false);
    });
  });
});