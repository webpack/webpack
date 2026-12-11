## tokenizes: tokens

```
name[0,1] </>/<=/>=[1,2] name[2,3] <</>>/>>>[3,5] name[5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,6] operator="<"
      left: Identifier[0,1] name="a"
      right: BinaryExpression[2,6] operator=">>"
        left: Identifier[2,3] name="b"
        right: Identifier[5,6] name="c"
```

## prints {"mode":"beautify"}: code

```
a < b >> c;
```

## prints {"mode":"minify"}: code

```
a<b>>c;
```

## prints {"mode":"copy"}: code

```
a<b>>c;
```
