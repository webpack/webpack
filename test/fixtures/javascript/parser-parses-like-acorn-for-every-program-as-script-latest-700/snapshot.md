## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] ...[13,16] name[16,17] ,[17,18] name[19,20] }[21,22] )[22,23] {[24,25] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: FunctionDeclaration[0,26]
    id: Identifier[9,10] name="f"
    params: ObjectPattern[11,22]
      properties[0]: RestElement[13,17]
        argument: Identifier[16,17] name="a"
      properties[1]: Property[19,20] shorthand kind="init"
        key: Identifier[19,20] name="b"
        value: Identifier[19,20] name="b"
    body: BlockStatement[24,26]
```

## parses: errors

```
warning[17,18]:rest-trailing-comma
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:17)
```
