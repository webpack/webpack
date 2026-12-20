## tokenizes: tokens

```
name[0,3] name[4,8] =[9,10] num[11,13] ,[13,14] name[15,24] =[25,26] num[27,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="script"
  body: VariableDeclaration[0,29] kind="let"
    declarations[0]: VariableDeclarator[4,13]
      id: Identifier[4,8] name="eval"
      init: Literal[11,13] value=42 raw="42"
    declarations[1]: VariableDeclarator[15,29]
      id: Identifier[15,24] name="arguments"
      init: Literal[27,29] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (1:4)
```
