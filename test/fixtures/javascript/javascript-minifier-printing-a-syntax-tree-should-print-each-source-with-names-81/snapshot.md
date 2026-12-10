## tokenizes: tokens

```
export[0,6] default[7,14] class[15,20] {[21,22] }[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExportDefaultDeclaration[0,23]
    declaration: ClassDeclaration[15,23]
      body: ClassBody[21,23]
```

## prints {"mode":"beautify"}: code

```
export default class {}
```

## prints {"mode":"minify"}: code

```
export default class{}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default class{}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
export default class{}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
export default class{}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
export default class{}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
export default class{}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
export default class{}
```
