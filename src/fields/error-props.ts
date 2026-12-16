type ErrorProps = {
  'aria-invalid'?: true;
  'aria-describedby'?: string;
};

export const errorId = (name: string) => `${name}-error`;

export const errorProps = (name: string, showError: boolean, describedBy?: string): ErrorProps =>
  showError ? { 'aria-invalid': true, 'aria-describedby': [describedBy, errorId(name)].filter(Boolean).join(' ') } : {};
