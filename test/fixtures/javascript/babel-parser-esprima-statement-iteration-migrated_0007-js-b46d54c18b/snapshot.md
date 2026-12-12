## tokenizes: tokens

```
while[0,5] ([6,7] name[7,8] </>/<=/>=[9,10] num[11,13] )[13,14] {[15,16] name[17,18] ++/--[18,20] ;[20,21] name[22,23] ++/--[23,25] ;[25,26] }[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: WhileStatement[0,28]
    test: BinaryExpression[7,13] operator="<"
      left: Identifier[7,8] name="x"
      right: Literal[11,13] value=10 raw="10"
    body: BlockStatement[15,28]
      body[0]: ExpressionStatement[17,21]
        expression: UpdateExpression[17,20] operator="++"
          argument: Identifier[17,18] name="x"
      body[1]: ExpressionStatement[22,26]
        expression: UpdateExpression[22,25] operator="--"
          argument: Identifier[22,23] name="y"
```

## prints {"mode":"beautify"}: code

```
while (x < 10) {
  x++;
  y--;
}
```

## prints {"mode":"minify"}: code

```
while(x<10){x++;y--}
```

## prints {"mode":"copy"}: code

```
while (x < 10) { x++; y--; }

```
