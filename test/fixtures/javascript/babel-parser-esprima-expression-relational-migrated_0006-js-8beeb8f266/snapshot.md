## tokenizes: tokens

```
name[0,1] </>/<=/>=[2,3] name[4,5] </>/<=/>=[6,7] name[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: BinaryExpression[0,9] operator="<"
      left: BinaryExpression[0,5] operator="<"
        left: Identifier[0,1] name="x"
        right: Identifier[4,5] name="y"
      right: Identifier[8,9] name="z"
```

## prints {"mode":"beautify"}: code

```
x < y < z;
```

## prints {"mode":"minify"}: code

```
x<y<z;
```

## prints {"mode":"copy"}: code

```
x < y < z

```
