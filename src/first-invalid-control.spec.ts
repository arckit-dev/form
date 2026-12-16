import { describe, expect, it } from 'vitest';
import { firstInvalidControl } from './first-invalid-control';

const elementsOf = (html: string) => {
  const form = document.createElement('form');
  form.innerHTML = html;
  return form.elements;
};

const invalid = { errors: [{ message: 'required' }] };
const valid = { errors: [] };

describe('firstInvalidControl', () => {
  it('should return the first invalid control in document order', () => {
    const elements = elementsOf('<input name="firstname"><select name="status"></select><input name="email">');

    expect(firstInvalidControl(elements, { email: invalid, status: invalid, firstname: valid })?.name).toBe('status');
  });

  it('should return the first option of an invalid group', () => {
    const elements = elementsOf(
      '<fieldset><input type="checkbox" name="topics" id="a"><input type="checkbox" name="topics" id="b"></fieldset>'
    );

    expect(firstInvalidControl(elements, { topics: invalid })?.id).toBe('a');
  });

  it('should skip disabled controls', () => {
    const elements = elementsOf('<input name="firstname" disabled><input name="email">');

    expect(firstInvalidControl(elements, { firstname: invalid, email: invalid })?.name).toBe('email');
  });

  it('should return nothing when every field is valid', () => {
    expect(firstInvalidControl(elementsOf('<input name="email">'), { email: valid })).toBeUndefined();
  });
});
