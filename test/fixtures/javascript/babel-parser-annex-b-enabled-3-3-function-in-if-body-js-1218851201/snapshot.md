## tokenizes: tokens

```
if[0,2] ([3,4] num[4,5] )[5,6] function[7,15] name[16,17] ([17,18] )[18,19] {[20,21] }[21,22] if[23,25] ([26,27] num[27,28] )[28,29] ;[29,30] else[31,35] function[36,44] name[45,46] ([46,47] )[47,48] {[49,50] }[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="script"
  body[0]: IfStatement[0,22]
    test: Literal[4,5] value=0 raw="0"
    consequent: FunctionDeclaration[7,22]
      id: Identifier[16,17] name="f"
      body: BlockStatement[20,22]
  body[1]: IfStatement[23,51]
    test: Literal[27,28] value=0 raw="0"
    consequent: EmptyStatement[29,30]
    alternate: FunctionDeclaration[36,51]
      id: Identifier[45,46] name="g"
      body: BlockStatement[49,51]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:7)
```
