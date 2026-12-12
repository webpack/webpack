## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,9] ([9,10] num[10,12]=0n )[12,13] ,[13,14] name[14,20] ([20,21] +/-[21,22] num[22,24]=1n )[24,25] ,[25,26] name[26,32] ([32,33] num[33,34] )[34,35] ,[35,36] name[36,43] ([43,44] {[44,45] }[45,46] )[46,47] ,[47,48] name[48,55] ([55,56] {[56,57] name[57,58] :[58,59] name[59,60] ([60,61] )[61,62] }[62,63] )[63,64] ][64,65] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body: ExpressionStatement[0,65]
    expression: AssignmentExpression[0,65] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,65]
        elements[0]: CallExpression[3,13]
          callee: Identifier[3,9] name="BigInt"
          arguments: Literal[10,12] value=0n raw="0n"
        elements[1]: CallExpression[14,25]
          callee: Identifier[14,20] name="BigInt"
          arguments: UnaryExpression[21,24] prefix operator="-"
            argument: Literal[22,24] value=1n raw="1n"
        elements[2]: CallExpression[26,35]
          callee: Identifier[26,32] name="BigInt"
          arguments: Literal[33,34] value=1 raw="1"
        elements[3]: CallExpression[36,47]
          callee: Identifier[36,43] name="Boolean"
          arguments: ObjectExpression[44,46]
        elements[4]: CallExpression[48,64]
          callee: Identifier[48,55] name="Boolean"
          arguments: ObjectExpression[56,63]
            properties: Property[57,62] kind="init"
              key: Identifier[57,58] name="a"
              value: CallExpression[59,62]
                callee: Identifier[59,60] name="f"
```

## prints {"mode":"beautify"}: code

```
x = [BigInt(0n), BigInt(-1n), BigInt(1), Boolean({}), Boolean({ a: f() })];
```

## prints {"mode":"minify"}: code

```
x=[BigInt(0n),BigInt(-1n),BigInt(1),Boolean({}),Boolean({a:f()})];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[0n,BigInt(-1n),BigInt(1),!0,!!{a:f()}];
```

## prints {"mode":"copy"}: code

```
x=[BigInt(0n),BigInt(-1n),BigInt(1),Boolean({}),Boolean({a:f()})]

```
