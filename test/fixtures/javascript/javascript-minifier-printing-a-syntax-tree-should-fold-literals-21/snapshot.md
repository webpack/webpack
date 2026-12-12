## tokenizes: tokens

```
string[0,3|1,2]="a" +/-[3,4] name[4,5] +/-[5,6] string[6,9|7,8]="c" +/-[9,10] name[10,11] ;[11,12] name[12,13] +/-[13,14] string[14,17|15,16]="b" +/-[17,18] name[18,19] +/-[19,20] string[20,23|21,22]="d" ;[23,24] string[24,27|25,26]="a" +/-[27,28] name[28,29] +/-[29,30] string[30,33|31,32]="c" +/-[33,34] name[34,35] +/-[35,36] string[36,39|37,38]="e" ;[39,40] name[40,41] ([41,42] )[42,43] +/-[43,44] string[44,47|45,46]="a" +/-[47,48] name[48,49] ([49,50] )[50,51] ;[51,52] ([52,53] name[53,54] +/-[54,55] name[55,56] )[56,57] +/-[57,58] string[58,61|59,60]="c" +/-[61,62] name[62,63] ;[63,64] string[64,67|65,66]="a" +/-[67,68] ([68,69] name[69,70] +/-[70,71] string[71,74|72,73]="c" )[74,75] +/-[75,76] name[76,77] ;[77,78] name[78,79] =[79,80] string[80,83|81,82]="a" +/-[83,84] name[84,85] +/-[85,86] string[86,89|87,88]="c" +/-[89,90] name[90,91] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: BinaryExpression[0,11] operator="+"
      left: BinaryExpression[0,9] operator="+"
        left: BinaryExpression[0,5] operator="+"
          left: Literal[0,3] value="a" raw="\"a\""
          right: Identifier[4,5] name="b"
        right: Literal[6,9] value="c" raw="\"c\""
      right: Identifier[10,11] name="d"
  body[1]: ExpressionStatement[12,24]
    expression: BinaryExpression[12,23] operator="+"
      left: BinaryExpression[12,19] operator="+"
        left: BinaryExpression[12,17] operator="+"
          left: Identifier[12,13] name="a"
          right: Literal[14,17] value="b" raw="\"b\""
        right: Identifier[18,19] name="c"
      right: Literal[20,23] value="d" raw="\"d\""
  body[2]: ExpressionStatement[24,40]
    expression: BinaryExpression[24,39] operator="+"
      left: BinaryExpression[24,35] operator="+"
        left: BinaryExpression[24,33] operator="+"
          left: BinaryExpression[24,29] operator="+"
            left: Literal[24,27] value="a" raw="\"a\""
            right: Identifier[28,29] name="b"
          right: Literal[30,33] value="c" raw="\"c\""
        right: Identifier[34,35] name="d"
      right: Literal[36,39] value="e" raw="\"e\""
  body[3]: ExpressionStatement[40,52]
    expression: BinaryExpression[40,51] operator="+"
      left: BinaryExpression[40,47] operator="+"
        left: CallExpression[40,43]
          callee: Identifier[40,41] name="f"
        right: Literal[44,47] value="a" raw="\"a\""
      right: CallExpression[48,51]
        callee: Identifier[48,49] name="g"
  body[4]: ExpressionStatement[52,64]
    expression: BinaryExpression[52,63] operator="+"
      left: BinaryExpression[52,61] operator="+"
        left: BinaryExpression[53,56] operator="+"
          left: Identifier[53,54] name="a"
          right: Identifier[55,56] name="b"
        right: Literal[58,61] value="c" raw="\"c\""
      right: Identifier[62,63] name="d"
  body[5]: ExpressionStatement[64,78]
    expression: BinaryExpression[64,77] operator="+"
      left: BinaryExpression[64,75] operator="+"
        left: Literal[64,67] value="a" raw="\"a\""
        right: BinaryExpression[69,74] operator="+"
          left: Identifier[69,70] name="b"
          right: Literal[71,74] value="c" raw="\"c\""
      right: Identifier[76,77] name="d"
  body[6]: ExpressionStatement[78,91]
    expression: AssignmentExpression[78,91] operator="="
      left: Identifier[78,79] name="x"
      right: BinaryExpression[80,91] operator="+"
        left: BinaryExpression[80,89] operator="+"
          left: BinaryExpression[80,85] operator="+"
            left: Literal[80,83] value="a" raw="\"a\""
            right: Identifier[84,85] name="b"
          right: Literal[86,89] value="c" raw="\"c\""
        right: Identifier[90,91] name="d"
```

## prints {"mode":"beautify"}: code

```
"a" + b + "c" + d;
a + "b" + c + "d";
"a" + b + "c" + d + "e";
f() + "a" + g();
a + b + "c" + d;
"a" + (b + "c") + d;
x = "a" + b + "c" + d;
```

## prints {"mode":"minify"}: code

```
"a"+b+"c"+d;a+"b"+c+"d";"a"+b+"c"+d+"e";f()+"a"+g();a+b+"c"+d;"a"+(b+"c")+d;x="a"+b+"c"+d;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
""+b+d,a+""+c,""+b+d,f()+""+g(),a+b+""+d,""+(b+"c")+d,x="a"+b+"c"+d;
```

## prints {"mode":"copy"}: code

```
"a"+b+"c"+d;a+"b"+c+"d";"a"+b+"c"+d+"e";f()+"a"+g();(a+b)+"c"+d;"a"+(b+"c")+d;x="a"+b+"c"+d

```
