## tokenizes: tokens

```
num[0,8]=7450n end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: Literal[0,8] value=7450n raw="0o16432n"
```

## prints {"mode":"beautify"}: code

```
0o16432n;
```

## prints {"mode":"minify"}: code

```
7450n;
```

## prints {"mode":"copy"}: code

```
0o16432n

```
