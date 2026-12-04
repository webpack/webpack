## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] {[16,17] name[18,19] :[19,20] num[21,22] }[23,24] )[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExportDefaultDeclaration[0,26]
    declaration: ObjectExpression[16,24]
      properties: Property[18,22] kind="init"
        key: Identifier[18,19] name="a"
        value: Literal[21,22] value=1 raw="1"
```

## prints {"mode":"minify"}: code

```
export default{a:1};
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default{a:1}

```
