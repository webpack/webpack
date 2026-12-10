## tokenizes: tokens

```
string[0,16|1,15]="HelloRWorld" end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: ExpressionStatement[0,16] directive="Hello\\122World"
    expression: Literal[0,16] value="HelloRWorld" raw="\"Hello\\122World\""
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:6)
```
