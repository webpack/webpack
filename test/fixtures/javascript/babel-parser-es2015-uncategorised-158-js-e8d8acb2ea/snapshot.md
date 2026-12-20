## tokenizes: tokens

```
([0,1] ([1,2] {[2,3] name[3,4] }[4,5] =[6,7] {[8,9] name[9,10] :[10,11] num[12,14] }[14,15] )[15,16] =>[17,19] {[20,21] }[21,22] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ArrowFunctionExpression[1,22]
      params: AssignmentPattern[2,15]
        left: ObjectPattern[2,5]
          properties: Property[3,4] shorthand kind="init"
            key: Identifier[3,4] name="x"
            value: Identifier[3,4] name="x"
        right: ObjectExpression[8,15]
          properties: Property[9,14] kind="init"
            key: Identifier[9,10] name="x"
            value: Literal[12,14] value=10 raw="10"
      body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
({ x } = { x: 10 }) => {};
```

## prints {"mode":"minify"}: code

```
({x}={x:10})=>{};
```

## prints {"mode":"copy"}: code

```
(({x} = {x: 10}) => {})
```
