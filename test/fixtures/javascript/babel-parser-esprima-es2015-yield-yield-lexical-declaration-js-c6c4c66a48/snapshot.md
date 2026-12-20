## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] num[12,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: VariableDeclaration[0,15] kind="let"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="yield"
      init: Literal[12,14] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:4)
```
