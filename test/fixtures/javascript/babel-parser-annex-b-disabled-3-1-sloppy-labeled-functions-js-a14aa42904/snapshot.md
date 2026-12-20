## tokenizes: tokens

```
name[0,1] :[1,2] function[3,11] name[12,14] ([14,15] )[15,16] {[17,18] }[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body: LabeledStatement[0,19]
    label: Identifier[0,1] name="x"
    body: FunctionDeclaration[3,19]
      id: Identifier[12,14] name="fn"
      body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:3)
```
