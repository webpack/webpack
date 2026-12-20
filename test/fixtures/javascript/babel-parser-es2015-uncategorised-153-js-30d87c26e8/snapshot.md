## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[12,13] }[13,14] =[15,16] {[17,18] name[18,19] :[19,20] num[21,23] }[23,24] )[24,25] {[26,27] }[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: FunctionDeclaration[0,28]
    id: Identifier[9,10] name="f"
    params: AssignmentPattern[11,24]
      left: ObjectPattern[11,14]
        properties: Property[12,13] shorthand kind="init"
          key: Identifier[12,13] name="x"
          value: Identifier[12,13] name="x"
      right: ObjectExpression[17,24]
        properties: Property[18,23] kind="init"
          key: Identifier[18,19] name="x"
          value: Literal[21,23] value=10 raw="10"
    body: BlockStatement[26,28]
```

## prints {"mode":"beautify"}: code

```
function f({ x } = { x: 10 }) {}
```

## prints {"mode":"minify"}: code

```
function f({x}={x:10}){}
```

## prints {"mode":"copy"}: code

```
function f({x} = {x: 10}) {}
```
