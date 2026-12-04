## tokenizes: tokens

```
export[0,6] default[7,14] name[15,20] num[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExportDefaultDeclaration[0,23]
    declaration: AwaitExpression[15,22]
      argument: Literal[21,22] value=0 raw="0"
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
export default await 0;
```
