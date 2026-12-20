## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,7] .[7,8] name[8,11] ([11,12] +/-[12,13] num[13,14] ,[14,15] num[15,16] )[16,17] ,[17,18] name[18,22] .[22,23] name[23,26] ([26,27] +/-[27,28] num[28,29] ,[29,30] num[30,31] )[31,32] .[32,33] name[33,34] ,[34,35] +/-[35,36] name[36,40] .[40,41] name[41,44] ([44,45] +/-[45,46] num[46,47] )[47,48] ,[48,49] name[49,53] .[53,54] name[54,57] ([57,58] +/-[58,59] num[59,60] ,[60,61] num[61,62] )[62,63] ([63,64] )[64,65] ][65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: ExpressionStatement[0,66]
    expression: AssignmentExpression[0,66] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,66]
        elements[0]: CallExpression[3,17]
          callee: MemberExpression[3,11]
            object: Identifier[3,7] name="Math"
            property: Identifier[8,11] name="min"
          arguments[0]: UnaryExpression[12,14] prefix operator="-"
            argument: Literal[13,14] value=1 raw="1"
          arguments[1]: Literal[15,16] value=2 raw="2"
        elements[1]: MemberExpression[18,34]
          object: CallExpression[18,32]
            callee: MemberExpression[18,26]
              object: Identifier[18,22] name="Math"
              property: Identifier[23,26] name="min"
            arguments[0]: UnaryExpression[27,29] prefix operator="-"
              argument: Literal[28,29] value=1 raw="1"
            arguments[1]: Literal[30,31] value=2 raw="2"
          property: Identifier[33,34] name="x"
        elements[2]: UnaryExpression[35,48] prefix operator="-"
          argument: CallExpression[36,48]
            callee: MemberExpression[36,44]
              object: Identifier[36,40] name="Math"
              property: Identifier[41,44] name="abs"
            arguments: UnaryExpression[45,47] prefix operator="-"
              argument: Literal[46,47] value=3 raw="3"
        elements[3]: CallExpression[49,65]
          callee: CallExpression[49,63]
            callee: MemberExpression[49,57]
              object: Identifier[49,53] name="Math"
              property: Identifier[54,57] name="min"
            arguments[0]: UnaryExpression[58,60] prefix operator="-"
              argument: Literal[59,60] value=1 raw="1"
            arguments[1]: Literal[61,62] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = [Math.min(-1, 2), Math.min(-1, 2).x, -Math.abs(-3), Math.min(-1, 2)()];
```

## prints {"mode":"minify"}: code

```
x=[Math.min(-1,2),Math.min(-1,2).x,-Math.abs(-3),Math.min(-1,2)()];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[-1,(-1).x,-3,(-1)()];
```

## prints {"mode":"copy"}: code

```
x=[Math.min(-1,2),Math.min(-1,2).x,-Math.abs(-3),Math.min(-1,2)()]
```
