## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] function[16,24] ([24,25] )[25,26] {[27,28] }[28,29] )[29,30] ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExportDefaultDeclaration[0,31]
    declaration: FunctionExpression[16,29]
      body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
export default (function () {});
```

## prints {"mode":"minify"}: code

```
export default(function(){});
```

## prints {"mode":"copy"}: code

```
export default (function() {});

```
