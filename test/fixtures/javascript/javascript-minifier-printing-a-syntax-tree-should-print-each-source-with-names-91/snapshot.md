## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] class[16,21] {[22,23] }[23,24] )[24,25] .[25,26] name[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExportDefaultDeclaration[0,28]
    declaration: MemberExpression[15,27]
      object: ClassExpression[16,24]
        body: ClassBody[22,24]
      property: Identifier[26,27] name="a"
```

## prints {"mode":"minify"}: code

```
export default(class{}).a;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default(class{}).a

```
