## tokenizes: tokens

```
string[0,8|1,7]="a" end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8] directive="\\u0061"
    expression: Literal[0,8] value="a" raw="\"\\u0061\""
```

## prints {"mode":"beautify"}: code

```
"\u0061";
```

## prints {"mode":"copy"}: code

```
"\u0061"
```
