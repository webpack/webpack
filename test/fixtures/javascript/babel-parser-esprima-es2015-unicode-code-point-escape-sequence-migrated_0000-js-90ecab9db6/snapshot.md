## tokenizes: tokens

```
string[0,20|1,19]="\\u{714E}\\u{8336}" end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20] directive="\\\\u{714E}\\\\u{8336}"
    expression: Literal[0,20] value="\\u{714E}\\u{8336}" raw="\"\\\\u{714E}\\\\u{8336}\""
```

## prints {"mode":"beautify"}: code

```
"\\u{714E}\\u{8336}";
```

## prints {"mode":"copy"}: code

```
"\\u{714E}\\u{8336}"

```
