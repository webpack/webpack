## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] {[16,17] }[17,18] )[18,19] .[19,20] name[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExportDefaultDeclaration[0,22]
    declaration: MemberExpression[15,21]
      object: ObjectExpression[16,18]
      property: Identifier[20,21] name="a"
```

## prints {"mode":"minify"}: code

```
export default{}.a;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default{}.a

```
