## tokenizes: tokens

```
export[0,6] default[7,14] name[15,16] =[17,18] name[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExportDefaultDeclaration[0,21]
    declaration: AssignmentExpression[15,20] operator="="
      left: Identifier[15,16] name="a"
      right: Identifier[19,20] name="b"
```

## prints {"mode":"beautify"}: code

```
export default a = b;
```

## prints {"mode":"minify"}: code

```
export default a=b;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default a=b

```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
export default a=b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
export default a=b;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
export default a=b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
export default a=b;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
export default a=b;
```
