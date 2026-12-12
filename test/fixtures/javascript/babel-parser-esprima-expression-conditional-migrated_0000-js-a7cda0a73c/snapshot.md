## tokenizes: tokens

```
name[0,1] ?[2,3] num[4,5] :[6,7] num[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: ConditionalExpression[0,9]
      test: Identifier[0,1] name="y"
      consequent: Literal[4,5] value=1 raw="1"
      alternate: Literal[8,9] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
y ? 1 : 2;
```

## prints {"mode":"minify"}: code

```
y?1:2;
```

## prints {"mode":"copy"}: code

```
y ? 1 : 2

```
