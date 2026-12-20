## tokenizes: tokens

```
name[0,1] &&[2,4] name[5,6] &&[7,9] name[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: LogicalExpression[0,11] operator="&&"
      left: LogicalExpression[0,6] operator="&&"
        left: Identifier[0,1] name="x"
        right: Identifier[5,6] name="y"
      right: Identifier[10,11] name="z"
```

## prints {"mode":"beautify"}: code

```
x && y && z;
```

## prints {"mode":"minify"}: code

```
x&&y&&z;
```

## prints {"mode":"copy"}: code

```
x && y && z

```
