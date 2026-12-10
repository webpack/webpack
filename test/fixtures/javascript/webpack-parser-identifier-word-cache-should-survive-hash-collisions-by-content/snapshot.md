## tokenizes: tokens

```
name[0,4] +/-[5,6] name[7,11] +/-[12,13] name[14,18] +/-[19,20] name[21,26] +/-[27,28] name[29,33] ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: BinaryExpression[0,33] operator="+"
      left: BinaryExpression[0,26] operator="+"
        left: BinaryExpression[0,18] operator="+"
          left: BinaryExpression[0,11] operator="+"
            left: Identifier[0,4] name="aaaa"
            right: Identifier[7,11] name="ahri"
          right: Identifier[14,18] name="aaaa"
        right: Identifier[21,26] name="aafom"
      right: Identifier[29,33] name="aaaa"
```

## prints {"mode":"beautify"}: code

```
aaaa + ahri + aaaa + aafom + aaaa;
```

## prints {"mode":"minify"}: code

```
aaaa+ahri+aaaa+aafom+aaaa;
```
