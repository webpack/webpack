## tokenizes: tokens

```
export[0,6] default[7,14] name[15,20] ([21,22] )[22,23] =>[24,26] {[27,28] }[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExportDefaultDeclaration[0,30]
    declaration: ArrowFunctionExpression[15,29] async
      body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
export default async () => {};
```

## prints {"mode":"minify"}: code

```
export default async()=>{};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default async()=>{}

```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
export default async()=>{};
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
export default async()=>{};
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
export default async()=>{};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
export default async()=>{};
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
export default async()=>{};
```
