## tokenizes: tokens

```
[[0,1] ][1,2] +/-[2,3] num[3,5]=1n end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: BinaryExpression[0,5] operator="-"
      left: ArrayExpression[0,2]
      right: Literal[3,5] value=1n raw="1n"
```

## prints {"mode":"beautify"}: code

```
[] - 1n;
```

## prints {"mode":"minify"}: code

```
[]-1n;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
[]-1n;
```

## prints {"mode":"copy"}: code

```
[]-1n
```
