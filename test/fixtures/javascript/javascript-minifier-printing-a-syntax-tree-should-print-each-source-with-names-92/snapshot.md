## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] *[23,24] name[25,26] ([26,27] )[27,28] {[29,30] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExportDefaultDeclaration[0,31]
    declaration: FunctionDeclaration[15,31] generator
      id: Identifier[25,26] name="g"
      body: BlockStatement[29,31]
```

## prints {"mode":"beautify"}: code

```
export default function* g() {}
```

## prints {"mode":"minify"}: code

```
export default function*g(){}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
export default function*t(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
export default function*t(){}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default function*t(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
export default function*t(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
export default function*t(){}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
export default function*g(){}
```
