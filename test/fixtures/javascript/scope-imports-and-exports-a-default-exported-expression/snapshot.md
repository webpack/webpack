## tokenizes: tokens

```
export[0,6] default[7,14] num[15,16] +/-[17,18] name[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExportDefaultDeclaration[0,21]
    declaration: BinaryExpression[15,20] operator="+"
      left: Literal[15,16] value=1 raw="1"
      right: Identifier[19,20] name="a"
```

## prints {"mode":"beautify"}: code

```
export default 1 + a;
```

## prints {"mode":"minify"}: code

```
export default 1+a;
```
