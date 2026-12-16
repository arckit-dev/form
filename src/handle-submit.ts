import type { AnyFormApi } from '@tanstack/react-form';
import type { SyntheticEvent } from 'react';
import { firstInvalidControl } from './first-invalid-control';

export const handleSubmit = (form: AnyFormApi) => async (event: SyntheticEvent<HTMLFormElement>) => {
  event.preventDefault();
  event.stopPropagation();
  const { elements } = event.currentTarget;
  await form.handleSubmit();
  firstInvalidControl(elements, form.state.fieldMeta)?.focus();
};
