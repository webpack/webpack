## tokenizes: tokens

```
regexp[0,27|1,26]=/x{4294967296,4294967295}x/ ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: Literal[0,27] raw="/x{4294967296,4294967295}x/"
```

## prints {"mode":"beautify"}: code

```
/x{4294967296,4294967295}x/;
```

## prints {"mode":"copy"}: code

```
/x{4294967296,4294967295}x/;

```
