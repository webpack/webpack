## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] function[16,24] ([24,25] )[25,26] {[26,27] }[27,28] )[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExportDefaultDeclaration[0,30]
    declaration: FunctionExpression[16,28]
      body: BlockStatement[26,28]
```

## prints {"mode":"beautify"}: code

```
export default (function () {});
```

## prints {"mode":"minify"}: code

```
export default(function(){});
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export default(function(){});
```

## prints {"mode":"copy"}: code

```
export default (function(){});
```
