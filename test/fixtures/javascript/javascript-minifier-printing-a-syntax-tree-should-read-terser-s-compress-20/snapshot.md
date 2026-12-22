## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] /[3,4] name[4,5] )[5,6] ;[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: CallExpression[0,6]
      callee: Identifier[0,1] name="g"
      arguments: BinaryExpression[2,5] operator="/"
        left: Identifier[2,3] name="a"
        right: Identifier[4,5] name="V"
```

## prints {"mode":"beautify"}: code

```
g(a / V);
```

## prints {"mode":"minify"}: code

```
g(a/V);
```

## prints {"mode":"minify","compress":{"global_defs":{"V":0}},"mangle":false}: code

```
g(a/0);
```

## prints {"mode":"copy"}: code

```
g(a/V);
```

## prints {"mode":"minify","compress":{"global_defs":{"V":{"fixture":"negativeZero"}}},"mangle":false}: code

```
g(a/(-0));
```
