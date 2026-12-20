## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] ([24,25] )[25,26] {[27,28] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExportDefaultDeclaration[0,29]
    declaration: FunctionDeclaration[15,29]
      body: BlockStatement[27,29]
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
export default function () {}

```
