## tokenizes: tokens

```
string[0,9|1,8]="\\u0061" end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9] directive="\\\\u0061"
    expression: Literal[0,9] value="\\u0061" raw="\"\\\\u0061\""
```

## prints {"mode":"beautify"}: code

```
"\\u0061";
```

## prints {"mode":"copy"}: code

```
"\\u0061"

```
