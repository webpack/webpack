## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] ...[11,14] [[14,15] name[16,17] ,[17,18] name[19,20] ][21,22] )[22,23] {[23,24] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: FunctionDeclaration[0,25]
    id: Identifier[9,10] name="x"
    params: RestElement[11,22]
      argument: ArrayPattern[14,22]
        elements[0]: Identifier[16,17] name="a"
        elements[1]: Identifier[19,20] name="b"
    body: BlockStatement[23,25]
```

## prints {"mode":"beautify"}: code

```
function x(...[a, b]) {}
```

## prints {"mode":"minify"}: code

```
function x(...[a,b]){}
```

## prints {"mode":"copy"}: code

```
function x(...[ a, b ]){}
```
