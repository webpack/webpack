## tokenizes: tokens

```
const[0,5] name[6,15] =[16,17] string[18,23|19,22]="foo" ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="script"
  body: VariableDeclaration[0,24] kind="const"
    declarations: VariableDeclarator[6,23]
      id: Identifier[6,15] name="interface"
      init: Literal[18,23] value="foo" raw="\"foo\""
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:6)
```
