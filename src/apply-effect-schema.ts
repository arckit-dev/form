import { Result, Schema, SchemaIssue } from 'effect';

type StandardErrors = Record<string, { message: string }[]>;

type Issue = ReturnType<typeof formatIssue>['issues'][number];

const EMPTY_ERRORS: StandardErrors = {};

const formatIssue = SchemaIssue.makeFormatterStandardSchemaV1();

const toKey = (segment: NonNullable<Issue['path']>[number]): string =>
  String(typeof segment === 'object' ? segment.key : segment);

const toStandardError = (errors: StandardErrors, { path = [], message }: Issue): StandardErrors => ({
  ...errors,
  ...Object.fromEntries(
    path.map((_, index) => [
      path
        .slice(0, index + 1)
        .map(toKey)
        .join('.'),
      [{ message }]
    ])
  )
});

export const applyEffectSchema =
  <TFormData>(schema: Schema.ConstraintDecoder<unknown>) =>
  ({ value }: { value: TFormData }) => ({
    fields: Result.match(Schema.decodeUnknownResult(schema, { errors: 'all' })(value), {
      onSuccess: () => EMPTY_ERRORS,
      onFailure: ({ issue }) => formatIssue(issue).issues.reduce(toStandardError, EMPTY_ERRORS)
    })
  });
