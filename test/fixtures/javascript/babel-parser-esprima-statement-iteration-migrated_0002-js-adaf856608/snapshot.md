## tokenizes: tokens

```
do[0,2] {[3,4] name[5,6] ++/--[6,8] ;[8,9] name[10,11] ++/--[11,13] ;[13,14] }[15,16] while[17,22] ([23,24] name[24,25] </>/<=/>=[26,27] num[28,30] )[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: DoWhileStatement[0,31]
    body: BlockStatement[3,16]
      body[0]: ExpressionStatement[5,9]
        expression: UpdateExpression[5,8] operator="++"
          argument: Identifier[5,6] name="x"
      body[1]: ExpressionStatement[10,14]
        expression: UpdateExpression[10,13] operator="--"
          argument: Identifier[10,11] name="y"
    test: BinaryExpression[24,30] operator="<"
      left: Identifier[24,25] name="x"
      right: Literal[28,30] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
do {
  x++;
  y--;
} while (x < 10);
```

## prints {"mode":"minify"}: code

```
do{x++;y--}while(x<10);
```

## prints {"mode":"copy"}: code

```
do { x++; y--; } while (x < 10)

```
