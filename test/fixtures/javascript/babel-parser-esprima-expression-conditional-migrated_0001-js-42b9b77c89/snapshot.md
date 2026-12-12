## tokenizes: tokens

```
name[0,1] &&[2,4] name[5,6] ?[7,8] num[9,10] :[11,12] num[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ConditionalExpression[0,14]
      test: LogicalExpression[0,6] operator="&&"
        left: Identifier[0,1] name="x"
        right: Identifier[5,6] name="y"
      consequent: Literal[9,10] value=1 raw="1"
      alternate: Literal[13,14] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x && y ? 1 : 2;
```

## prints {"mode":"minify"}: code

```
x&&y?1:2;
```

## prints {"mode":"copy"}: code

```
x && y ? 1 : 2

```
