## tokenizes: tokens

```
([0,1] class[1,6] {[7,8] name[8,9] ([9,10] {[10,11] name[11,12] }[12,13] =[14,15] {[16,17] name[17,18] :[18,19] num[20,22] }[22,23] )[23,24] {[25,26] }[26,27] }[27,28] )[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: ClassExpression[1,28]
      body: ClassBody[7,28]
        body: MethodDefinition[8,27] kind="method"
          key: Identifier[8,9] name="f"
          value: FunctionExpression[9,27]
            params: AssignmentPattern[10,23]
              left: ObjectPattern[10,13]
                properties: Property[11,12] shorthand kind="init"
                  key: Identifier[11,12] name="x"
                  value: Identifier[11,12] name="x"
              right: ObjectExpression[16,23]
                properties: Property[17,22] kind="init"
                  key: Identifier[17,18] name="x"
                  value: Literal[20,22] value=10 raw="10"
            body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
(
  class {
    f({ x } = { x: 10 }) {}
  }
);
```

## prints {"mode":"minify"}: code

```
(class{f({x}={x:10}){}});
```

## prints {"mode":"copy"}: code

```
(class {f({x} = {x: 10}) {}})
```
