## tokenizes: tokens

```
name[0,4] .[4,5] name[5,8] ([8,9] name[9,13] .[13,14] name[14,20] ([20,21] )[21,22] )[22,23] ;[23,24] name[24,28] .[28,29] name[29,32] ([32,33] +/-[33,34] name[34,37] )[37,38] ;[38,39] name[39,43] .[43,44] name[44,47] ([47,48] num[48,49] ,[49,50] +/-[50,51] name[51,59] ,[59,60] name[60,63] )[63,64] ;[64,65] name[65,69] .[69,70] name[70,73] ([73,74] +/-[74,75] num[75,77]=1n )[77,78] ;[78,79] name[79,80] =[80,81] num[81,82] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: CallExpression[0,23]
      callee: MemberExpression[0,8]
        object: Identifier[0,4] name="Math"
        property: Identifier[5,8] name="abs"
      arguments: CallExpression[9,22]
        callee: MemberExpression[9,20]
          object: Identifier[9,13] name="Math"
          property: Identifier[14,20] name="random"
  body[1]: ExpressionStatement[24,39]
    expression: CallExpression[24,38]
      callee: MemberExpression[24,32]
        object: Identifier[24,28] name="Math"
        property: Identifier[29,32] name="abs"
      arguments: UnaryExpression[33,37] prefix operator="-"
        argument: Identifier[34,37] name="NaN"
  body[2]: ExpressionStatement[39,65]
    expression: CallExpression[39,64]
      callee: MemberExpression[39,47]
        object: Identifier[39,43] name="Math"
        property: Identifier[44,47] name="min"
      arguments[0]: Literal[48,49] value=0 raw="0"
      arguments[1]: UnaryExpression[50,59] prefix operator="-"
        argument: Identifier[51,59] name="Infinity"
      arguments[2]: Identifier[60,63] name="NaN"
  body[3]: ExpressionStatement[65,79]
    expression: CallExpression[65,78]
      callee: MemberExpression[65,73]
        object: Identifier[65,69] name="Math"
        property: Identifier[70,73] name="abs"
      arguments: UnaryExpression[74,77] prefix operator="-"
        argument: Literal[75,77] value=1n raw="1n"
  body[4]: ExpressionStatement[79,82]
    expression: AssignmentExpression[79,82] operator="="
      left: Identifier[79,80] name="x"
      right: Literal[81,82] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Math.abs(Math.random());
Math.abs(-NaN);
Math.min(0, -Infinity, NaN);
Math.abs(-1n);
x = 1;
```

## prints {"mode":"minify"}: code

```
Math.abs(Math.random());Math.abs(-NaN);Math.min(0,-Infinity,NaN);Math.abs(-1n);x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Math.abs(-1n),x=1;
```

## prints {"mode":"copy"}: code

```
Math.abs(Math.random());Math.abs(-NaN);Math.min(0,-Infinity,NaN);Math.abs(-1n);x=1
```
