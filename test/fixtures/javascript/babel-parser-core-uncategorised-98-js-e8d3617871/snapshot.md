## tokenizes: tokens

```
string[0,16|1,15]="Hello92World" end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: ExpressionStatement[0,16] directive="Hello\\712World"
    expression: Literal[0,16] value="Hello92World" raw="\"Hello\\712World\""
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:6)
```
