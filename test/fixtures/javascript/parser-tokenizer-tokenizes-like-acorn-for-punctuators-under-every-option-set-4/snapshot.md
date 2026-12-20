## tokenizes: tokens

```
name[0,1] +/-[2,3] name[4,5] +/-[6,7] name[8,9] ;[9,10] name[11,12] _=[13,15] num[16,17] ;[17,18] name[19,20] _=[21,23] num[24,25] ;[25,26] name[27,28] ++/--[28,30] ;[30,31] ++/--[32,34] name[34,35] ;[35,36] +/-[37,38] name[38,39] ;[39,40] +/-[41,42] name[42,43] ;[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: BinaryExpression[0,9] operator="-"
      left: BinaryExpression[0,5] operator="+"
        left: Identifier[0,1] name="a"
        right: Identifier[4,5] name="b"
      right: Identifier[8,9] name="c"
  body[1]: ExpressionStatement[11,18]
    expression: AssignmentExpression[11,17] operator="+="
      left: Identifier[11,12] name="a"
      right: Literal[16,17] value=1 raw="1"
  body[2]: ExpressionStatement[19,26]
    expression: AssignmentExpression[19,25] operator="-="
      left: Identifier[19,20] name="a"
      right: Literal[24,25] value=1 raw="1"
  body[3]: ExpressionStatement[27,31]
    expression: UpdateExpression[27,30] operator="++"
      argument: Identifier[27,28] name="a"
  body[4]: ExpressionStatement[32,36]
    expression: UpdateExpression[32,35] prefix operator="--"
      argument: Identifier[34,35] name="a"
  body[5]: ExpressionStatement[37,40]
    expression: UnaryExpression[37,39] prefix operator="+"
      argument: Identifier[38,39] name="a"
  body[6]: ExpressionStatement[41,44]
    expression: UnaryExpression[41,43] prefix operator="-"
      argument: Identifier[42,43] name="a"
```

## prints {"mode":"beautify"}: code

```
a + b - c;
a += 1;
a -= 1;
a++;
--a;
+a;
-a;
```

## prints {"mode":"minify"}: code

```
a+b-c;a+=1;a-=1;a++;--a;+a;-a;
```

## prints {"mode":"copy"}: code

```
a + b - c; a += 1; a -= 1; a++; --a; +a; -a;
```
