import { Schema } from 'effect';
import { describe, expect, it } from 'vitest';
import { applyEffectSchema } from './apply-effect-schema';

const Email = Schema.String.pipe(Schema.pattern(/@/, { message: () => 'invalid' }));

const Contact = Schema.Struct({ name: Schema.String, email: Email });

const messagesOf = (fields: Record<string, { message: string }[]>) =>
  Object.fromEntries(Object.entries(fields).map(([name, errors]) => [name, errors.map(({ message }) => message)]));

describe('applyEffectSchema', () => {
  it('should not report any error for a valid value', () => {
    const result = applyEffectSchema(Contact)({ value: { name: 'Jean', email: 'jean@example.com' } });

    expect(result).toStrictEqual({ fields: {} });
  });

  it('should report the custom message of the invalid field', () => {
    const result = applyEffectSchema(Contact)({ value: { name: 'Jean', email: 'jean' } });

    expect(messagesOf(result.fields)).toStrictEqual({ email: ['invalid'] });
  });

  it('should report every invalid field', () => {
    const result = applyEffectSchema(Contact)({ value: { email: 'jean' } });

    expect(Object.keys(result.fields).toSorted()).toStrictEqual(['email', 'name']);
  });

  it('should report a nested error on the field and on its parents', () => {
    const result = applyEffectSchema(Schema.Struct({ contact: Contact }))({
      value: { contact: { name: 'Jean', email: 'jean' } }
    });

    expect(messagesOf(result.fields)).toStrictEqual({ contact: ['invalid'], 'contact.email': ['invalid'] });
  });

  it('should report an array error with its index', () => {
    const result = applyEffectSchema(Schema.Struct({ emails: Schema.Array(Email) }))({
      value: { emails: ['jean@example.com', 'jean'] }
    });

    expect(messagesOf(result.fields)).toStrictEqual({ emails: ['invalid'], 'emails.1': ['invalid'] });
  });
});
