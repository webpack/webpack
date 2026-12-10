## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] string[8,16|9,15]="A\u0000" end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="x"
      init: Literal[8,16] value="A\u0000" raw="\"\\101\\0\""
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:9)
```
