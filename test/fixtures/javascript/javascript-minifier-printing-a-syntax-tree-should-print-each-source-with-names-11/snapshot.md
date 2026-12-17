## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] ([23,24] )[24,25] {[25,26] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExportDefaultDeclaration[0,27]
    declaration: FunctionDeclaration[15,27]
      body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
export default function () {}
```

## prints {"mode":"minify"}: code

```
export default function(){}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default function(){}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
export default function(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
export default function(){}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
export default function(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
export default function(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export default function(){}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
export default function(){}
```

## prints {"mode":"copy"}: code

```
export default function(){}
```
