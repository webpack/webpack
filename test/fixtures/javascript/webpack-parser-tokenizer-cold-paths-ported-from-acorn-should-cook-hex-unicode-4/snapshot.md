## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,14|9,13]=" 0" end=14
```

## parses: tree

```
Program[0,14] sourceType="script"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,5] name="x"
      init: Literal[8,14] value=" 0" raw="\"\\400\""
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:9)
```
