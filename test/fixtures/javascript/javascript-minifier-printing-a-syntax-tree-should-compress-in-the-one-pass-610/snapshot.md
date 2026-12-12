## tokenizes: tokens

```
if[0,2] ([2,3] ([3,4] name[4,5] <</>>/>>>[5,8] name[8,9] )[9,10] ==/!=/===/!==[10,13] num[13,14] )[14,15] name[15,16] ([16,17] )[17,18] ;[18,19] if[19,21] ([21,22] ([22,23] ([23,24] name[24,25] |[25,26] num[26,27] )[27,28] &[28,29] name[29,30] )[30,31] ==/!=/===/!==[31,34] num[34,35] )[35,36] name[36,37] ([37,38] )[38,39] ;[39,40] if[40,42] ([42,43] ([43,44] name[44,45] &[45,46] name[46,47] )[47,48] ==/!=/===/!==[48,51] num[51,52] )[52,53] name[53,54] ([54,55] )[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: IfStatement[0,19]
    test: BinaryExpression[3,14] operator="!=="
      left: BinaryExpression[4,9] operator=">>>"
        left: Identifier[4,5] name="a"
        right: Identifier[8,9] name="b"
      right: Literal[13,14] value=0 raw="0"
    consequent: ExpressionStatement[15,19]
      expression: CallExpression[15,18]
        callee: Identifier[15,16] name="f"
  body[1]: IfStatement[19,40]
    test: BinaryExpression[22,35] operator="==="
      left: BinaryExpression[23,30] operator="&"
        left: BinaryExpression[24,27] operator="|"
          left: Identifier[24,25] name="a"
          right: Literal[26,27] value=1 raw="1"
        right: Identifier[29,30] name="b"
      right: Literal[34,35] value=0 raw="0"
    consequent: ExpressionStatement[36,40]
      expression: CallExpression[36,39]
        callee: Identifier[36,37] name="g"
  body[2]: IfStatement[40,56]
    test: BinaryExpression[43,52] operator="==="
      left: BinaryExpression[44,47] operator="&"
        left: Identifier[44,45] name="a"
        right: Identifier[46,47] name="b"
      right: Literal[51,52] value=0 raw="0"
    consequent: ExpressionStatement[53,56]
      expression: CallExpression[53,56]
        callee: Identifier[53,54] name="h"
```

## prints {"mode":"beautify"}: code

```
if (a >>> b !== 0) f();
if (((a | 1) & b) === 0) g();
if ((a & b) === 0) h();
```

## prints {"mode":"minify"}: code

```
if(a>>>b!==0)f();if(((a|1)&b)===0)g();if((a&b)===0)h();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a>>>b&&f(),!((a|1)&b)&&g(),(a&b)===0&&h();
```

## prints {"mode":"copy"}: code

```
if((a>>>b)!==0)f();if(((a|1)&b)===0)g();if((a&b)===0)h()
```
