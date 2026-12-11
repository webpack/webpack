## tokenizes: tokens

```
([0,1] num[1,2] +/-[3,4] num[5,6] )[7,8] *[9,10] num[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: BinaryExpression[0,12] operator="*"
      left: BinaryExpression[1,6] operator="+"
        left: Literal[1,2] value=1 raw="1"
        right: Literal[5,6] value=2 raw="2"
      right: Literal[11,12] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
(1 + 2) * 3;
```

## prints {"mode":"minify"}: code

```
(1+2)*3;
```

## prints {"mode":"copy"}: code

```
(1 + 2 ) * 3
```
