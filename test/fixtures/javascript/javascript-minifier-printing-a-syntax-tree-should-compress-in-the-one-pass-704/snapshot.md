## tokenizes: tokens

```
name[0,4] .[4,5] name[5,8] ?.[8,10] ([10,11] num[11,12] )[12,13] ;[13,14] name[14,18] ?.[18,20] name[20,23] ([23,24] num[24,25] )[25,26] ;[26,27] name[27,31] [[31,32] string[32,37|33,36]="abs" ][37,38] ([38,39] num[39,40] )[40,41] ;[41,42] name[42,43] .[43,44] name[44,48] .[48,49] name[49,52] ([52,53] num[53,54] )[54,55] ;[55,56] name[56,60] .[60,61] name[61,64] .[64,65] name[65,69] ([69,70] num[70,71] )[71,72] ;[72,73] name[73,74] =[74,75] num[75,76] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: ChainExpression[0,13]
      expression: CallExpression[0,13] optional
        callee: MemberExpression[0,8]
          object: Identifier[0,4] name="Math"
          property: Identifier[5,8] name="abs"
        arguments: Literal[11,12] value=1 raw="1"
  body[1]: ExpressionStatement[14,27]
    expression: ChainExpression[14,26]
      expression: CallExpression[14,26]
        callee: MemberExpression[14,23] optional
          object: Identifier[14,18] name="Math"
          property: Identifier[20,23] name="abs"
        arguments: Literal[24,25] value=1 raw="1"
  body[2]: ExpressionStatement[27,42]
    expression: CallExpression[27,41]
      callee: MemberExpression[27,38] computed
        object: Identifier[27,31] name="Math"
        property: Literal[32,37] value="abs" raw="\"abs\""
      arguments: Literal[39,40] value=1 raw="1"
  body[3]: ExpressionStatement[42,56]
    expression: CallExpression[42,55]
      callee: MemberExpression[42,52]
        object: MemberExpression[42,48]
          object: Identifier[42,43] name="a"
          property: Identifier[44,48] name="Math"
        property: Identifier[49,52] name="abs"
      arguments: Literal[53,54] value=1 raw="1"
  body[4]: ExpressionStatement[56,73]
    expression: CallExpression[56,72]
      callee: MemberExpression[56,69]
        object: MemberExpression[56,64]
          object: Identifier[56,60] name="Math"
          property: Identifier[61,64] name="abs"
        property: Identifier[65,69] name="call"
      arguments: Literal[70,71] value=1 raw="1"
  body[5]: ExpressionStatement[73,76]
    expression: AssignmentExpression[73,76] operator="="
      left: Identifier[73,74] name="x"
      right: Literal[75,76] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Math.abs?.(1);
Math?.abs(1);
Math["abs"](1);
a.Math.abs(1);
Math.abs.call(1);
x = 1;
```

## prints {"mode":"minify"}: code

```
Math.abs?.(1);Math?.abs(1);Math["abs"](1);a.Math.abs(1);Math.abs.call(1);x=1;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Math.abs?.(1),Math?.abs(1),a.Math.abs(1),Math.abs.call(1),x=1;
```

## prints {"mode":"copy"}: code

```
Math.abs?.(1);Math?.abs(1);Math["abs"](1);a.Math.abs(1);Math.abs.call(1);x=1
```
