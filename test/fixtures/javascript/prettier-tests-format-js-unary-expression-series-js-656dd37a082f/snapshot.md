## tokenizes: tokens

```
num[0,1] +/-[2,3] ++/--[4,6] name[6,7] ;[7,8] num[9,10] +/-[11,12] name[13,14] ++/--[14,16] ;[16,17] +/-[19,20] ++/--[21,23] name[23,24] ;[24,25] +/-[26,27] name[28,29] ++/--[29,31] ;[31,32] name[34,35] ++/--[35,37] +/-[38,39] num[40,41] ;[41,42] ++/--[43,45] name[45,46] +/-[47,48] num[49,50] ;[50,51] num[53,54] +/-[55,56] ++/--[57,59] name[59,60] ;[60,61] num[62,63] +/-[64,65] name[66,67] ++/--[67,69] ;[69,70] +/-[72,73] ++/--[74,76] name[76,77] ;[77,78] +/-[79,80] name[81,82] ++/--[82,84] ;[84,85] name[87,88] ++/--[88,90] +/-[91,92] num[93,94] ;[94,95] ++/--[96,98] name[98,99] +/-[100,101] num[102,103] ;[103,104] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: BinaryExpression[0,7] operator="+"
      left: Literal[0,1] value=1 raw="1"
      right: UpdateExpression[4,7] prefix operator="++"
        argument: Identifier[6,7] name="x"
  body[1]: ExpressionStatement[9,17]
    expression: BinaryExpression[9,16] operator="+"
      left: Literal[9,10] value=1 raw="1"
      right: UpdateExpression[13,16] operator="++"
        argument: Identifier[13,14] name="x"
  body[2]: ExpressionStatement[19,25]
    expression: UnaryExpression[19,24] prefix operator="+"
      argument: UpdateExpression[21,24] prefix operator="++"
        argument: Identifier[23,24] name="x"
  body[3]: ExpressionStatement[26,32]
    expression: UnaryExpression[26,31] prefix operator="+"
      argument: UpdateExpression[28,31] operator="++"
        argument: Identifier[28,29] name="x"
  body[4]: ExpressionStatement[34,42]
    expression: BinaryExpression[34,41] operator="+"
      left: UpdateExpression[34,37] operator="++"
        argument: Identifier[34,35] name="x"
      right: Literal[40,41] value=1 raw="1"
  body[5]: ExpressionStatement[43,51]
    expression: BinaryExpression[43,50] operator="+"
      left: UpdateExpression[43,46] prefix operator="++"
        argument: Identifier[45,46] name="x"
      right: Literal[49,50] value=1 raw="1"
  body[6]: ExpressionStatement[53,61]
    expression: BinaryExpression[53,60] operator="-"
      left: Literal[53,54] value=1 raw="1"
      right: UpdateExpression[57,60] prefix operator="--"
        argument: Identifier[59,60] name="x"
  body[7]: ExpressionStatement[62,70]
    expression: BinaryExpression[62,69] operator="-"
      left: Literal[62,63] value=1 raw="1"
      right: UpdateExpression[66,69] operator="--"
        argument: Identifier[66,67] name="x"
  body[8]: ExpressionStatement[72,78]
    expression: UnaryExpression[72,77] prefix operator="-"
      argument: UpdateExpression[74,77] prefix operator="--"
        argument: Identifier[76,77] name="x"
  body[9]: ExpressionStatement[79,85]
    expression: UnaryExpression[79,84] prefix operator="-"
      argument: UpdateExpression[81,84] operator="--"
        argument: Identifier[81,82] name="x"
  body[10]: ExpressionStatement[87,95]
    expression: BinaryExpression[87,94] operator="-"
      left: UpdateExpression[87,90] operator="--"
        argument: Identifier[87,88] name="x"
      right: Literal[93,94] value=1 raw="1"
  body[11]: ExpressionStatement[96,104]
    expression: BinaryExpression[96,103] operator="-"
      left: UpdateExpression[96,99] prefix operator="--"
        argument: Identifier[98,99] name="x"
      right: Literal[102,103] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
1 + ++x;
1 + x++;

+ ++x;
+x++;

x++ + 1;
++x + 1;

1 - --x;
1 - x--;

- --x;
-x--;

x-- - 1;
--x - 1;
```

## prints {"mode":"minify"}: code

```
1+ ++x;1+x++;+ ++x;+x++;x+++1;++x+1;1- --x;1-x--;- --x;-x--;x---1;--x-1;
```

## prints {"mode":"copy"}: code

```
1 + ++x;
1 + x++;

+ ++x;
+ x++;

x++ + 1;
++x + 1;

1 - --x;
1 - x--;

- --x;
- x--;

x-- - 1;
--x - 1;

```
