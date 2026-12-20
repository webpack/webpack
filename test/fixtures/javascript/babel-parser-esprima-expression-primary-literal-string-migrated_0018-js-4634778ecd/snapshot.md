## tokenizes: tokens

```
string[0,14|1,13]="Hello\u0001World" end=14
```

## parses: tree

```
Program[0,14] sourceType="script"
  body: ExpressionStatement[0,14] directive="Hello\\1World"
    expression: Literal[0,14] value="Hello\u0001World" raw="\"Hello\\1World\""
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:6)
```
