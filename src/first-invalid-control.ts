type FieldMeta = Record<string, { errors: unknown[] } | undefined>;

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | HTMLButtonElement;

const isControl = (element: Element): element is Control => 'name' in element && 'disabled' in element;

export const firstInvalidControl = (elements: Iterable<Element>, fieldMeta: FieldMeta): Control | undefined =>
  [...elements].filter(isControl).find(({ name, disabled }) => !disabled && (fieldMeta[name]?.errors.length ?? 0) > 0);
