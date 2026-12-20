## tokenizes: tokens

```
([0,1] num[1,2] /[3,4] name[5,6] )[6,7] **[8,10] ([11,12] num[12,13] /[14,15] num[16,17] )[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: BinaryExpression[0,18] operator="**"
      left: BinaryExpression[1,6] operator="/"
        left: Literal[1,2] value=1 raw="1"
        right: Identifier[5,6] name="n"
      right: BinaryExpression[12,17] operator="/"
        left: Literal[12,13] value=1 raw="1"
        right: Literal[16,17] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
(1 / n) ** (1 / 2);
```

## prints {"mode":"minify"}: code

```
(1/n)**(1/2);
```

## prints {"mode":"copy"}: code

```
(1 / n) ** (1 / 2)
```
