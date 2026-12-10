## tokenizes: tokens

```
export[0,6] default[7,14] name[15,20] function[21,29] name[30,31] ([31,32] )[32,33] {[34,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExportDefaultDeclaration[0,36]
    declaration: FunctionDeclaration[15,36] async
      id: Identifier[30,31] name="h"
      body: BlockStatement[34,36]
```

## prints {"mode":"beautify"}: code

```
export default async function h() {}
```

## prints {"mode":"minify"}: code

```
export default async function h(){}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
export default async function n(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
export default async function n(){}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default async function n(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
export default async function n(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
export default async function n(){}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
export default async function h(){}
```
