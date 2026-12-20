## tokenizes: tokens

```
if[0,2] ([3,4] name[4,11] )[11,12] function[13,21] name[22,23] ([23,24] )[24,25] {[25,26] }[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="script"
  body: IfStatement[0,27]
    test: Identifier[4,11] name="morning"
    consequent: FunctionDeclaration[13,27]
      id: Identifier[22,23] name="a"
      body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:13)
```
