## tokenizes: tokens

```
string[0,6|1,5]="a" end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6] directive="\\x61"
    expression: Literal[0,6] value="a" raw="\"\\x61\""
```

## prints {"mode":"beautify"}: code

```
"\x61";
```

## prints {"mode":"copy"}: code

```
"\x61"
```
