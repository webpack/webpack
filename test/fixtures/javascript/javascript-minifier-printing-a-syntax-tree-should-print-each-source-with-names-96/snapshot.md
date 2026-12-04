## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] function[16,24] ([25,26] )[26,27] {[28,29] }[29,30] )[30,31] ;[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExportDefaultDeclaration[0,32]
    declaration: FunctionExpression[16,30]
      body: BlockStatement[28,30]
```

## prints {"mode":"minify"}: code

```
export default(function(){});
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default(function(){})

```
