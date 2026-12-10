## tokenizes: tokens

```
[[0,1] ...[1,4] name[4,13] ][13,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ArrayExpression[0,14]
      elements: SpreadElement[1,13]
        argument: Identifier[4,13] name="arguments"
```

## prints {"mode":"beautify"}: code

```
[ ...arguments ];
```

## prints {"mode":"minify"}: code

```
[...arguments];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
[...arguments];
```
