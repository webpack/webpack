## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] ([3,4] {[4,5] name[5,6] }[6,7] =[8,9] {[10,11] name[11,12] :[12,13] num[14,16] }[16,17] )[17,18] {[19,20] }[20,21] }[21,22] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ObjectExpression[1,22]
      properties: Property[2,21] method kind="init"
        key: Identifier[2,3] name="f"
        value: FunctionExpression[3,21]
          params: AssignmentPattern[4,17]
            left: ObjectPattern[4,7]
              properties: Property[5,6] shorthand kind="init"
                key: Identifier[5,6] name="x"
                value: Identifier[5,6] name="x"
            right: ObjectExpression[10,17]
              properties: Property[11,16] kind="init"
                key: Identifier[11,12] name="x"
                value: Literal[14,16] value=10 raw="10"
          body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
({ f({ x } = { x: 10 }) {} });
```

## prints {"mode":"minify"}: code

```
({f({x}={x:10}){}});
```

## prints {"mode":"copy"}: code

```
({f({x} = {x: 10}) {}})
```
