## tokenizes: tokens

```
export[0,6] default[7,14] num[15,16] +/-[17,18] num[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExportDefaultDeclaration[0,21]
    declaration: BinaryExpression[15,20] operator="+"
      left: Literal[15,16] value=1 raw="1"
      right: Literal[19,20] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
export default 1 + 2;
```

## prints {"mode":"minify"}: code

```
export default 1+2;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
export default 3;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
export default 3;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
export default 3;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default 3

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
export default 3;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
export default 3;
```
