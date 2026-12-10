## tokenizes: tokens

```
string[0,17|1,16]="Hello\n2World" end=17
```

## parses: tree

```
Program[0,17] sourceType="script"
  body: ExpressionStatement[0,17] directive="Hello\\0122World"
    expression: Literal[0,17] value="Hello\n2World" raw="\"Hello\\0122World\""
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:6)
```
