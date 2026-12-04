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

## prints {"mode":"minify"}: code

```
export default function(){}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
export default function(){}
```
