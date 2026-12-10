## tokenizes: tokens

```
debugger[0,8] ;[8,9] const[10,15] name[16,20] =[21,22] num[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body[0]: DebuggerStatement[0,9]
  body[1]: VariableDeclaration[10,25] kind="const"
    declarations: VariableDeclarator[16,24]
      id: Identifier[16,20] name="kept"
      init: Literal[23,24] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
debugger;
const kept = 1;
```

## prints {"mode":"minify"}: code

```
debugger;const kept=1;
```
