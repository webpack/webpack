## tokenizes: tokens

```
name[0,1] </>/<=/>=[2,3] name[4,5] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: BinaryExpression[0,5] operator="<"
      left: Identifier[0,1] name="x"
      right: Identifier[4,5] name="y"
```

## prints {"mode":"beautify"}: code

```
x < y;
```

## prints {"mode":"minify"}: code

```
x<y;
```

## prints {"mode":"copy"}: code

```
x < y

```
