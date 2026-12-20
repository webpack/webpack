## tokenizes: tokens

```
name[0,3] :[3,4] function[5,13] name[14,17] ([17,18] )[18,19] {[20,21] }[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="script"
  body: LabeledStatement[0,22]
    label: Identifier[0,3] name="foo"
    body: FunctionDeclaration[5,22]
      id: Identifier[14,17] name="bar"
      body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:5)
```
