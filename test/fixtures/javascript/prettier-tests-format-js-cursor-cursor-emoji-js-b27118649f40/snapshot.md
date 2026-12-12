## tokenizes: tokens

```
string[0,10|1,9]="😀😀😀😀" end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10] directive="😀😀😀😀"
    expression: Literal[0,10] value="😀😀😀😀" raw="\"😀😀😀😀\""
```

## prints {"mode":"beautify"}: code

```
"😀😀😀😀";
```

## prints {"mode":"copy"}: code

```
"😀😀😀😀"

```
