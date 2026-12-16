## [2.0.2](https://github.com/arckit-dev/form/compare/v2.0.1...v2.0.2) (2026-12-16)


### Bug Fixes

* link invalid fields to their error and focus the first one ([889be16](https://github.com/arckit-dev/form/commit/889be16ba80b3646e7ecd16c13a3da4741dbbbf2))

## [2.0.1](https://github.com/arckit-dev/form/compare/v2.0.0...v2.0.1) (2026-05-30)


### Bug Fixes

* import light field components statically to avoid Suspense flash ([c4000c1](https://github.com/arckit-dev/form/commit/c4000c1f340ca9fd4d9c3fc3c71cb32f6ed9c73d))

# [2.0.0](https://github.com/arckit-dev/form/compare/v1.3.0...v2.0.0) (2026-05-30)


* feat!: move applyEffectSchema to @arckit/form/effect-schema subpath ([4ebddb7](https://github.com/arckit-dev/form/commit/4ebddb786250e0e3f7d79678091b20c8a9c66f21))


### Bug Fixes

* add typesVersions fallback for effect-schema subpath (node10) ([e0d7b62](https://github.com/arckit-dev/form/commit/e0d7b6298df08bd9b45c163025f73e5d329c8a23))


### BREAKING CHANGES

* applyEffectSchema is no longer exported from @arckit/form.
Import it from @arckit/form/effect-schema instead.

# [1.3.0](https://github.com/arckit-dev/form/compare/v1.2.0...v1.3.0) (2026-05-29)


### Features

* add CheckboxGroup field, Label required/suffix and ErrorMessage icon ([dbad72d](https://github.com/arckit-dev/form/commit/dbad72de05146967fb812b8acb05681124464995))

# [1.2.0](https://github.com/arckit-dev/form/compare/v1.1.0...v1.2.0) (2026-05-08)


### Features

* add formSubmitted parameter to hasError ([2d2843f](https://github.com/arckit-dev/form/commit/2d2843f08ac6cb0938173a253bf16dcc5f4aaac5))
* add isInvalid and onValueChange to Checkbox field ([8f426bd](https://github.com/arckit-dev/form/commit/8f426bde3baa63481f9ef540050424c1c0b18880))
* add Select field component ([72fd4c6](https://github.com/arckit-dev/form/commit/72fd4c6e7822f8f62f0e89a81541be38f09f9ce4))

# [1.1.0](https://github.com/arckit-dev/form/compare/v1.0.1...v1.1.0) (2026-05-05)


### Features

* add transformValue composition helper ([e777800](https://github.com/arckit-dev/form/commit/e777800ded48f1a0a2a2075724e03a62d96a08ff))

## [1.0.1](https://github.com/arckit-dev/form/compare/v1.0.0...v1.0.1) (2026-04-24)


### Bug Fixes

* import ComboBox from daisyui primitives-client ([c76c5f3](https://github.com/arckit-dev/form/commit/c76c5f351bfd7a8d233ecfcb76cd468e3bc31839))

# 1.0.0 (2026-04-23)


### Features

* initial form package with TanStack Form integration ([68920db](https://github.com/arckit-dev/form/commit/68920db7fbc92446bcd0ccd523d59f58a8f0d111))
