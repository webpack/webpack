## tokenizes: tokens

```
name[0,5] :[5,6] function[7,15] name[16,17] ([17,18] )[18,19] {[20,21] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="script"
  body: LabeledStatement[0,22]
    label: Identifier[0,5] name="label"
    body: FunctionDeclaration[7,22]
      id: Identifier[16,17] name="f"
      body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:7)
```
