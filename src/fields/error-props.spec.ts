import { describe, expect, it } from 'vitest';
import { errorId, errorProps } from './error-props';

describe('errorProps', () => {
  it('should link an invalid field to its error message', () => {
    expect(errorProps('email', true)).toEqual({ 'aria-invalid': true, 'aria-describedby': errorId('email') });
  });

  it('should keep the existing description before the error message', () => {
    expect(errorProps('email', true, 'email-hint')['aria-describedby']).toBe('email-hint email-error');
  });

  it('should leave a valid field untouched', () => {
    expect(errorProps('email', false, 'email-hint')).toEqual({});
  });
});
