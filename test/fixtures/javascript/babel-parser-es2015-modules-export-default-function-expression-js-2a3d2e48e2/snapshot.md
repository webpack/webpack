## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] function[16,24] name[25,26] ([26,27] )[27,28] {[29,30] }[30,31] )[31,32] ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExportDefaultDeclaration[0,33]
    declaration: FunctionExpression[16,31]
      id: Identifier[25,26] name="a"
      body: BlockStatement[29,31]
```

## prints {"mode":"beautify"}: code

```
export default (function a() {});
```

## prints {"mode":"minify"}: code

```
export default(function a(){});
```

## prints {"mode":"copy"}: code

```
export default (function a() {});

```
