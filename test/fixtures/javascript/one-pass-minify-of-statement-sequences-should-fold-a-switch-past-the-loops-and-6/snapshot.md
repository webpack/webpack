## tokenizes: tokens

```
name[0,1] ([1,2] {[2,3] ...[3,6] {[6,7] name[7,8] :[8,9] num[9,10] ,[10,11] ...[11,14] name[14,15] }[15,16] }[16,17] ,[17,18] [[19,20] ...[20,23] [[23,24] num[24,25] ,[25,26] ...[26,29] name[29,30] ][30,31] ][31,32] )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: CallExpression[0,33]
      callee: Identifier[0,1] name="f"
      arguments[0]: ObjectExpression[2,17]
        properties: SpreadElement[3,16]
          argument: ObjectExpression[6,16]
            properties[0]: Property[7,10] kind="init"
              key: Identifier[7,8] name="a"
              value: Literal[9,10] value=1 raw="1"
            properties[1]: SpreadElement[11,15]
              argument: Identifier[14,15] name="b"
      arguments[1]: ArrayExpression[19,32]
        elements: SpreadElement[20,31]
          argument: ArrayExpression[23,31]
            elements[0]: Literal[24,25] value=1 raw="1"
            elements[1]: SpreadElement[26,30]
              argument: Identifier[29,30] name="c"
```

## prints {"mode":"beautify"}: code

```
f({ ...{ a: 1, ...b } }, [...[1, ...c]]);
```

## prints {"mode":"minify"}: code

```
f({...{a:1,...b}},[...[1,...c]]);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f({a:1,...b},[1,...c]);
```

## prints {"mode":"copy"}: code

```
f({...{a:1,...b}}, [...[1,...c]])
```
