## tokenizes: tokens

```
name[0,6] ([6,7] name[7,8] .[8,9] name[9,10] )[10,11] ?.[11,13] ([13,14] name[14,15] )[15,16] ;[16,17] name[17,23] ([23,24] name[24,25] ?.[25,27] name[27,28] )[28,29] ([29,30] name[30,31] )[31,32] ;[32,33] new[33,36] ([36,37] name[37,43] ([43,44] name[44,45] .[45,46] name[46,47] )[47,48] )[48,49] ([49,50] name[50,51] )[51,52] ;[52,53] name[53,59] ([59,60] name[60,61] ([61,62] )[62,63] )[63,64] ([64,65] num[65,66] )[66,67] ;[67,68] name[68,74] ([74,75] ...[75,78] name[78,79] )[79,80] ([80,81] num[81,82] )[82,83] ;[83,84] name[84,90] ([90,91] name[91,92] ,[92,93] name[93,94] )[94,95] ([95,96] num[96,97] )[97,98] ;[98,99] name[99,100] =[100,101] name[101,107] ([107,108] name[108,109] )[109,110] .[110,111] name[111,112] ;[112,113] name[113,119] ([119,120] name[120,121] )[121,122] end=122
```

## parses: tree

```
Program[0,122] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: ChainExpression[0,16]
      expression: CallExpression[0,16] optional
        callee: CallExpression[0,11]
          callee: Identifier[0,6] name="Object"
          arguments: MemberExpression[7,10]
            object: Identifier[7,8] name="a"
            property: Identifier[9,10] name="b"
        arguments: Identifier[14,15] name="x"
  body[1]: ExpressionStatement[17,33]
    expression: CallExpression[17,32]
      callee: CallExpression[17,29]
        callee: Identifier[17,23] name="Object"
        arguments: ChainExpression[24,28]
          expression: MemberExpression[24,28] optional
            object: Identifier[24,25] name="a"
            property: Identifier[27,28] name="b"
      arguments: Identifier[30,31] name="x"
  body[2]: ExpressionStatement[33,53]
    expression: NewExpression[33,52]
      callee: CallExpression[37,48]
        callee: Identifier[37,43] name="Object"
        arguments: MemberExpression[44,47]
          object: Identifier[44,45] name="a"
          property: Identifier[46,47] name="b"
      arguments: Identifier[50,51] name="x"
  body[3]: ExpressionStatement[53,68]
    expression: CallExpression[53,67]
      callee: CallExpression[53,64]
        callee: Identifier[53,59] name="Object"
        arguments: CallExpression[60,63]
          callee: Identifier[60,61] name="f"
      arguments: Literal[65,66] value=1 raw="1"
  body[4]: ExpressionStatement[68,84]
    expression: CallExpression[68,83]
      callee: CallExpression[68,80]
        callee: Identifier[68,74] name="Object"
        arguments: SpreadElement[75,79]
          argument: Identifier[78,79] name="f"
      arguments: Literal[81,82] value=1 raw="1"
  body[5]: ExpressionStatement[84,99]
    expression: CallExpression[84,98]
      callee: CallExpression[84,95]
        callee: Identifier[84,90] name="Object"
        arguments[0]: Identifier[91,92] name="f"
        arguments[1]: Identifier[93,94] name="g"
      arguments: Literal[96,97] value=1 raw="1"
  body[6]: ExpressionStatement[99,113]
    expression: AssignmentExpression[99,112] operator="="
      left: Identifier[99,100] name="x"
      right: MemberExpression[101,112]
        object: CallExpression[101,110]
          callee: Identifier[101,107] name="Object"
          arguments: Identifier[108,109] name="f"
        property: Identifier[111,112] name="y"
  body[7]: ExpressionStatement[113,122]
    expression: CallExpression[113,122]
      callee: Identifier[113,119] name="Object"
      arguments: Identifier[120,121] name="f"
```

## prints {"mode":"beautify"}: code

```
Object(a.b)?.(x);
Object(a?.b)(x);
new (Object(a.b))(x);
Object(f())(1);
Object(...f)(1);
Object(f, g)(1);
x = Object(f).y;
Object(f);
```

## prints {"mode":"minify"}: code

```
Object(a.b)?.(x);Object(a?.b)(x);new(Object(a.b))(x);Object(f())(1);Object(...f)(1);Object(f,g)(1);x=Object(f).y;Object(f);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Object(a.b)?.(x),Object(a?.b)(x),new(Object(a.b))(x),Object(f())(1),Object(...f)(1),Object(f,g)(1),x=Object(f).y,f;
```

## prints {"mode":"copy"}: code

```
Object(a.b)?.(x);Object(a?.b)(x);new(Object(a.b))(x);Object(f())(1);Object(...f)(1);Object(f,g)(1);x=Object(f).y;Object(f)
```
