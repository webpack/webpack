## tokenizes: tokens

```
name[0,1] =[2,3] num[4,5] ;[5,6] name[7,8] _=[9,11] num[12,13] ;[13,14] name[15,16] ++/--[16,18] ;[18,19] ++/--[20,22] name[22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,5] value=1 raw="1"
  body[1]: ExpressionStatement[7,14]
    expression: AssignmentExpression[7,13] operator="+="
      left: Identifier[7,8] name="x"
      right: Literal[12,13] value=2 raw="2"
  body[2]: ExpressionStatement[15,19]
    expression: UpdateExpression[15,18] operator="++"
      argument: Identifier[15,16] name="x"
  body[3]: ExpressionStatement[20,24]
    expression: UpdateExpression[20,23] prefix operator="--"
      argument: Identifier[22,23] name="x"
```

## prints {"mode":"beautify"}: code

```
x = 1;
x += 2;
x++;
--x;
```

## prints {"mode":"minify"}: code

```
x=1;x+=2;x++;--x;
```

## prints {"mode":"copy"}: code

```
x = 1; x += 2; x++; --x;
```
