## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] ...[11,14] {[14,15] name[16,17] }[18,19] )[19,20] {[20,21] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: FunctionDeclaration[0,22]
    id: Identifier[9,10] name="x"
    params: RestElement[11,19]
      argument: ObjectPattern[14,19]
        properties: Property[16,17] shorthand kind="init"
          key: Identifier[16,17] name="a"
          value: Identifier[16,17] name="a"
    body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
function x(...{ a }) {}
```

## prints {"mode":"minify"}: code

```
function x(...{a}){}
```

## prints {"mode":"copy"}: code

```
function x(...{ a }){}
```
