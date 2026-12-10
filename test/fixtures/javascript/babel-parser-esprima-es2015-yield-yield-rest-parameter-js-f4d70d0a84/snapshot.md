## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] ...[11,14] name[14,19] )[19,20] {[21,22] }[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="script"
  body: FunctionDeclaration[0,23]
    id: Identifier[9,10] name="f"
    params: RestElement[11,19]
      argument: Identifier[14,19] name="yield"
    body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:14)
```
