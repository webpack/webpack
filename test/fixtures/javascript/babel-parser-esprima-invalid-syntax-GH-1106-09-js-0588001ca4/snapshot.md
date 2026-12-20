## tokenizes: tokens

```
string[0,4|1,3]="9" ;[4,5] end=6
```

## parses: tree

```
Program[0,6] sourceType="script"
  body: ExpressionStatement[0,5] directive="\\9"
    expression: Literal[0,4] value="9" raw="\"\\9\""
```

## prints {"mode":"beautify"}: code

```
throws: Invalid escape sequence (1:2)
```
