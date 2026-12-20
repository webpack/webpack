## tokenizes: tokens

```
string[0,18|1,17]="\\u{00000000034}" end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,18] directive="\\\\u{00000000034}"
    expression: Literal[0,18] value="\\u{00000000034}" raw="\"\\\\u{00000000034}\""
```

## prints {"mode":"beautify"}: code

```
"\\u{00000000034}";
```

## prints {"mode":"copy"}: code

```
"\\u{00000000034}"

```
