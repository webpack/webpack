## tokenizes: tokens

```
string[0,15|1,14]="Hello\u0002World" end=15
```

## parses: tree

```
Program[0,15] sourceType="script"
  body: ExpressionStatement[0,15] directive="Hello\\02World"
    expression: Literal[0,15] value="Hello\u0002World" raw="\"Hello\\02World\""
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:6)
```
