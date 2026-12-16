## tokenizes: tokens

```
name[0,1] =[2,3] function[4,12] ([12,13] {[13,14] name[14,15] }[15,16] =[17,18] {[19,20] name[20,21] :[21,22] num[23,25] }[25,26] )[26,27] {[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: AssignmentExpression[0,30] operator="="
      left: Identifier[0,1] name="f"
      right: FunctionExpression[4,30]
        params: AssignmentPattern[13,26]
          left: ObjectPattern[13,16]
            properties: Property[14,15] shorthand kind="init"
              key: Identifier[14,15] name="x"
              value: Identifier[14,15] name="x"
          right: ObjectExpression[19,26]
            properties: Property[20,25] kind="init"
              key: Identifier[20,21] name="x"
              value: Literal[23,25] value=10 raw="10"
        body: BlockStatement[28,30]
```

## prints {"mode":"beautify"}: code

```
f = function ({ x } = { x: 10 }) {};
```

## prints {"mode":"minify"}: code

```
f=function({x}={x:10}){};
```

## prints {"mode":"copy"}: code

```
f = function({x} = {x: 10}) {}
```
