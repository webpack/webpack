## tokenizes: tokens

```
export[0,6] default[7,14] ([15,16] num[16,17] +/-[18,19] num[20,21] )[21,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExportDefaultDeclaration[0,23]
    declaration: BinaryExpression[16,21] operator="+"
      left: Literal[16,17] value=1 raw="1"
      right: Literal[20,21] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
export default 1 + 2;
```

## prints {"mode":"minify"}: code

```
export default 1+2;
```

## prints {"mode":"copy"}: code

```
export default (1 + 2);

```
