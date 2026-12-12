## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] ...[11,14] {[14,15] name[15,16] }[16,17] )[17,18] {[19,20] }[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: FunctionDeclaration[0,21]
    id: Identifier[9,10] name="f"
    params: RestElement[11,17]
      argument: ObjectPattern[14,17]
        properties: Property[15,16] shorthand kind="init"
          key: Identifier[15,16] name="a"
          value: Identifier[15,16] name="a"
    body: BlockStatement[19,21]
```

## prints {"mode":"beautify"}: code

```
function f(...{ a }) {}
```

## prints {"mode":"minify"}: code

```
function f(...{a}){}
```

## prints {"mode":"copy"}: code

```
function f(...{a}) {}

```
