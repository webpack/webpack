## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,12]=778 end=12
```

## parses: tree

```
Program[0,12] sourceType="script"
  body: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,5] name="x"
      init: Literal[8,12] value=778 raw="0778"
```

## prints {"mode":"beautify"}: code

```
throws: Invalid number (1:8)
```
