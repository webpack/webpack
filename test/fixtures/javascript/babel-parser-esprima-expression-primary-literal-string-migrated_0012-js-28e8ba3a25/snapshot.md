## tokenizes: tokens

```
string[0,16|1,15]="HelloÊWorld" end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: ExpressionStatement[0,16] directive="Hello\\312World"
    expression: Literal[0,16] value="HelloÊWorld" raw="\"Hello\\312World\""
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:6)
```
