## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] ([23,24] )[24,25] {[26,27] }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExportDefaultDeclaration[0,28]
    declaration: FunctionDeclaration[15,28]
      body: BlockStatement[26,28]
```

## prints {"mode":"beautify"}: code

```
export default function () {}
```

## prints {"mode":"minify"}: code

```
export default function(){}
```

## prints {"mode":"copy"}: code

```
export default function() {}

```
