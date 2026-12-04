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

## prints {"mode":"minify"}: code

```
export default class{}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default class{}
```
