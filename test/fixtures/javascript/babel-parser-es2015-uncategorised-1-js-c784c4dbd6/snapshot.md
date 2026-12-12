## tokenizes: tokens

```
string[0,18|1,17]="煎茶" end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18] directive="\\u{714E}\\u{8336}"
    expression: Literal[0,18] value="煎茶" raw="\"\\u{714E}\\u{8336}\""
```

## prints {"mode":"beautify"}: code

```
"\u{714E}\u{8336}";
```

## prints {"mode":"copy"}: code

```
"\u{714E}\u{8336}"
```
