## tokenizes: tokens

```
!/~[0,1] !/~[1,2] name[2,3] name[4,5] ++/--[5,7] name[8,9] ++/--[9,11] ;[11,12] +/-[13,14] +/-[14,15] num[15,16] ;[16,17] name[18,19] +/-[20,21] +/-[22,23] +/-[24,25] +/-[26,27] num[28,29] ;[29,30] name[31,32] +/-[33,34] ([35,36] +/-[36,37] ([38,39] +/-[39,40] ([41,42] +/-[42,43] num[44,45] )[45,46] )[46,47] )[47,48] name[49,50] *[51,52] +/-[53,54] name[54,55] ;[55,56] +/-[57,58] name[58,59] *[60,61] name[62,63] ;[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: ExpressionStatement[0,3]
    expression: UnaryExpression[0,3] prefix operator="!"
      argument: UnaryExpression[1,3] prefix operator="!"
        argument: Identifier[2,3] name="x"
  body[1]: ExpressionStatement[4,7]
    expression: UpdateExpression[4,7] operator="++"
      argument: Identifier[4,5] name="x"
  body[2]: ExpressionStatement[8,12]
    expression: UpdateExpression[8,11] operator="--"
      argument: Identifier[8,9] name="x"
  body[3]: ExpressionStatement[13,17]
    expression: UnaryExpression[13,16] prefix operator="-"
      argument: UnaryExpression[14,16] prefix operator="+"
        argument: Literal[15,16] value=1 raw="1"
  body[4]: ExpressionStatement[18,30]
    expression: BinaryExpression[18,29] operator="+"
      left: Identifier[18,19] name="x"
      right: UnaryExpression[22,29] prefix operator="+"
        argument: UnaryExpression[24,29] prefix operator="+"
          argument: UnaryExpression[26,29] prefix operator="+"
            argument: Literal[28,29] value=1 raw="1"
  body[5]: ExpressionStatement[31,48]
    expression: BinaryExpression[31,48] operator="+"
      left: Identifier[31,32] name="x"
      right: UnaryExpression[36,47] prefix operator="+"
        argument: UnaryExpression[39,46] prefix operator="+"
          argument: UnaryExpression[42,45] prefix operator="+"
            argument: Literal[44,45] value=1 raw="1"
  body[6]: ExpressionStatement[49,56]
    expression: BinaryExpression[49,55] operator="*"
      left: Identifier[49,50] name="x"
      right: UnaryExpression[53,55] prefix operator="+"
        argument: Identifier[54,55] name="y"
  body[7]: ExpressionStatement[57,64]
    expression: BinaryExpression[57,63] operator="*"
      left: UnaryExpression[57,59] prefix operator="+"
        argument: Identifier[58,59] name="x"
      right: Identifier[62,63] name="y"
```

## prints {"mode":"beautify"}: code

```
!!x;
x++;
x--;
- +1;
x + + + +1;
x + + + +1;
x * +y;
+x * y;
```

## prints {"mode":"minify"}: code

```
!!x;x++;x--;-+1;x+ + + +1;x+ + + +1;x*+y;+x*y;
```

## prints {"mode":"copy"}: code

```
!!x
x++
x--;
-+1;
x + + + + 1;
x + (+ (+ (+ 1)))
x * +y;
+x * y;

```
