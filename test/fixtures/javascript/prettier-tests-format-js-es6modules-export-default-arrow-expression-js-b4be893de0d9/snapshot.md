## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] )[16,17] =>[18,20] {[21,22] }[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExportDefaultDeclaration[0,24]
    declaration: ArrowFunctionExpression[15,23]
      body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
export default () => {};
```

## prints {"mode":"minify"}: code

```
export default()=>{};
```

## prints {"mode":"copy"}: code

```
export default () => {};

```
