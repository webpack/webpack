## tokenizes: tokens

```
name[0,2] ([2,3] +/-[3,4] num[4,5] ,[5,6] +/-[7,8] string[8,11|9,10]="2" ,[11,12] num[13,14] +/-[15,16] num[17,18] ,[18,19] string[20,23|21,22]="a" +/-[24,25] name[26,27] ,[27,28] name[29,30] +/-[31,32] string[33,36|34,35]="a" ,[36,37] num[38,39] +/-[40,41] num[42,43] ,[43,44] num[45,46] **[47,49] num[50,51] ,[51,52] num[53,54] <</>>/>>>[55,57] num[58,59] ,[59,60] num[61,62] %[63,64] num[65,66] ,[66,67] num[68,69] ==/!=/===/!==[70,73] num[74,75] ,[75,76] name[77,78] ==/!=/===/!==[79,81] name[82,83] )[83,84] ;[84,85] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body: ExpressionStatement[0,85]
    expression: CallExpression[0,84]
      callee: Identifier[0,2] name="fn"
      arguments[0]: UnaryExpression[3,5] prefix operator="-"
        argument: Literal[4,5] value=1 raw="1"
      arguments[1]: UnaryExpression[7,11] prefix operator="+"
        argument: Literal[8,11] value="2" raw="\"2\""
      arguments[2]: BinaryExpression[13,18] operator="+"
        left: Literal[13,14] value=1 raw="1"
        right: Literal[17,18] value=2 raw="2"
      arguments[3]: BinaryExpression[20,27] operator="+"
        left: Literal[20,23] value="a" raw="\"a\""
        right: Identifier[26,27] name="x"
      arguments[4]: BinaryExpression[29,36] operator="+"
        left: Identifier[29,30] name="x"
        right: Literal[33,36] value="a" raw="\"a\""
      arguments[5]: BinaryExpression[38,43] operator="-"
        left: Literal[38,39] value=1 raw="1"
        right: Literal[42,43] value=2 raw="2"
      arguments[6]: BinaryExpression[45,51] operator="**"
        left: Literal[45,46] value=2 raw="2"
        right: Literal[50,51] value=3 raw="3"
      arguments[7]: BinaryExpression[53,59] operator="<<"
        left: Literal[53,54] value=1 raw="1"
        right: Literal[58,59] value=2 raw="2"
      arguments[8]: BinaryExpression[61,66] operator="%"
        left: Literal[61,62] value=5 raw="5"
        right: Literal[65,66] value=2 raw="2"
      arguments[9]: BinaryExpression[68,75] operator="==="
        left: Literal[68,69] value=1 raw="1"
        right: Literal[74,75] value=1 raw="1"
      arguments[10]: BinaryExpression[77,83] operator="=="
        left: Identifier[77,78] name="a"
        right: Identifier[82,83] name="b"
```

## prints {"mode":"beautify"}: code

```
fn(
  -1,
  +"2",
  1 + 2,
  "a" + x,
  x + "a",
  1 - 2,
  2 ** 3,
  1 << 2,
  5 % 2,
  1 === 1,
  a == b
);
```

## prints {"mode":"minify"}: code

```
fn(-1,+"2",1+2,"a"+x,x+"a",1-2,2**3,1<<2,5%2,1===1,a==b);
```

## prints {"mode":"copy"}: code

```
fn(-1, +"2", 1 + 2, "a" + x, x + "a", 1 - 2, 2 ** 3, 1 << 2, 5 % 2, 1 === 1, a == b);
```
