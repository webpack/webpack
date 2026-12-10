## tokenizes: tokens

```
string[0,24|1,23]="A\u000089 0\u0001\nÿ" end=24
```

## parses: tree

```
Program[0,24] sourceType="script"
  body: ExpressionStatement[0,24] directive="\\101\\08\\9\\400\\1\\12\\377"
    expression: Literal[0,24] value="A\u000089 0\u0001\nÿ" raw="'\\101\\08\\9\\400\\1\\12\\377'"
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (1:1)
```
