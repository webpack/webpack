## tokenizes: tokens

```
string[0,16|1,15]="Hello812World" end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: ExpressionStatement[0,16] directive="Hello\\812World"
    expression: Literal[0,16] value="Hello812World" raw="\"Hello\\812World\""
```

## prints {"mode":"beautify"}: code

```
throws: Invalid escape sequence (1:7)
```
