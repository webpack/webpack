## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,16|9,15]="aAb" end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="x"
      init: Literal[8,16] value="aAb" raw="\"a\\101b\""
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:10)
```
