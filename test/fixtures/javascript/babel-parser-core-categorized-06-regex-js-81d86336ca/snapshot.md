## tokenizes: tokens

```
!/~[0,1] function[1,9] name[10,12] ([12,13] )[13,14] {[15,16] }[16,17] /[18,19] num[19,21] /[21,22] name[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: BinaryExpression[0,23] operator="/"
      left: BinaryExpression[0,21] operator="/"
        left: UnaryExpression[0,17] prefix operator="!"
          argument: FunctionExpression[1,17]
            id: Identifier[10,12] name="fn"
            body: BlockStatement[15,17]
        right: Literal[19,21] value=42 raw="42"
      right: Identifier[22,23] name="i"
```

## prints {"mode":"beautify"}: code

```
!function fn() {} / 42 / i;
```

## prints {"mode":"minify"}: code

```
!function fn(){}/42/i;
```

## prints {"mode":"copy"}: code

```
!function fn() {} /42/i;

```
