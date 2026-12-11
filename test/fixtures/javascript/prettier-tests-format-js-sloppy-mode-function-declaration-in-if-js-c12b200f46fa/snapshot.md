## tokenizes: tokens

```
if[0,2] ([3,4] false[4,9] )[9,10] function[11,19] name[20,23] ([23,24] )[24,25] {[25,26] }[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="script"
  body: IfStatement[0,27]
    test: Literal[4,9] value=false raw="false"
    consequent: FunctionDeclaration[11,27]
      id: Identifier[20,23] name="foo"
      body: BlockStatement[25,27]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:11)
```
