## tokenizes: tokens

```
if[0,2] ([2,3] ([3,4] name[4,5] |[5,6] name[6,7] )[7,8] ==/!=/===/!==[8,11] num[11,12] )[12,13] name[13,14] ([14,15] )[15,16] ;[16,17] if[17,19] ([19,20] ([20,21] name[21,22] |[22,23] name[23,24] )[24,25] ==/!=/===/!==[25,27] num[27,28] )[28,29] name[29,30] ([30,31] )[31,32] ;[32,33] name[33,34] =[34,35] ([35,36] name[36,37] &[37,38] name[38,39] )[39,40] ==/!=/===/!==[40,43] num[43,44] ;[44,45] name[45,46] =[46,47] ([47,48] name[48,49] &[49,50] name[50,51] )[51,52] ==/!=/===/!==[52,54] num[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: IfStatement[0,17]
    test: BinaryExpression[3,12] operator="!=="
      left: BinaryExpression[4,7] operator="|"
        left: Identifier[4,5] name="a"
        right: Identifier[6,7] name="b"
      right: Literal[11,12] value=0 raw="0"
    consequent: ExpressionStatement[13,17]
      expression: CallExpression[13,16]
        callee: Identifier[13,14] name="f"
  body[1]: IfStatement[17,33]
    test: BinaryExpression[20,28] operator="!="
      left: BinaryExpression[21,24] operator="|"
        left: Identifier[21,22] name="a"
        right: Identifier[23,24] name="b"
      right: Literal[27,28] value=0 raw="0"
    consequent: ExpressionStatement[29,33]
      expression: CallExpression[29,32]
        callee: Identifier[29,30] name="g"
  body[2]: ExpressionStatement[33,45]
    expression: AssignmentExpression[33,44] operator="="
      left: Identifier[33,34] name="x"
      right: BinaryExpression[35,44] operator="==="
        left: BinaryExpression[36,39] operator="&"
          left: Identifier[36,37] name="a"
          right: Identifier[38,39] name="b"
        right: Literal[43,44] value=0 raw="0"
  body[3]: ExpressionStatement[45,55]
    expression: AssignmentExpression[45,55] operator="="
      left: Identifier[45,46] name="x"
      right: BinaryExpression[47,55] operator="=="
        left: BinaryExpression[48,51] operator="&"
          left: Identifier[48,49] name="a"
          right: Identifier[50,51] name="b"
        right: Literal[54,55] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
if ((a | b) !== 0) f();
if ((a | b) != 0) g();
x = (a & b) === 0;
x = (a & b) == 0;
```

## prints {"mode":"minify"}: code

```
if((a|b)!==0)f();if((a|b)!=0)g();x=(a&b)===0;x=(a&b)==0;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
(a|b)!==0&&f(),a|b&&g(),x=(a&b)===0,x=!(a&b);
```

## prints {"mode":"copy"}: code

```
if((a|b)!==0)f();if((a|b)!=0)g();x=(a&b)===0;x=(a&b)==0
```
