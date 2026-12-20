## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] :[3,4] function[5,13] ([13,14] {[14,15] name[15,16] }[16,17] =[18,19] {[20,21] name[21,22] :[22,23] num[24,26] }[26,27] )[27,28] {[29,30] }[30,31] }[31,32] )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: ObjectExpression[1,32]
      properties: Property[2,31] kind="init"
        key: Identifier[2,3] name="f"
        value: FunctionExpression[5,31]
          params: AssignmentPattern[14,27]
            left: ObjectPattern[14,17]
              properties: Property[15,16] shorthand kind="init"
                key: Identifier[15,16] name="x"
                value: Identifier[15,16] name="x"
            right: ObjectExpression[20,27]
              properties: Property[21,26] kind="init"
                key: Identifier[21,22] name="x"
                value: Literal[24,26] value=10 raw="10"
          body: BlockStatement[29,31]
```

## prints {"mode":"beautify"}: code

```
({ f: function ({ x } = { x: 10 }) {} });
```

## prints {"mode":"minify"}: code

```
({f:function({x}={x:10}){}});
```

## prints {"mode":"copy"}: code

```
({f: function({x} = {x: 10}) {}})
```
