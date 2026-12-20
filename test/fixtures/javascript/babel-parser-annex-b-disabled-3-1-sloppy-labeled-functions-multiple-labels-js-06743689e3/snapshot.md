## tokenizes: tokens

```
name[0,1] :[1,2] name[3,4] :[4,5] function[6,14] name[15,17] ([17,18] )[18,19] {[20,21] }[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="script"
  body: LabeledStatement[0,22]
    label: Identifier[0,1] name="x"
    body: LabeledStatement[3,22]
      label: Identifier[3,4] name="y"
      body: FunctionDeclaration[6,22]
        id: Identifier[15,17] name="fn"
        body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:6)
```
