## tokenizes: tokens

```
new[0,3] name[4,5] </>/<=/>=[5,6] name[6,7] </>/<=/>=[7,8] ([8,9] name[9,10] )[10,11] ;[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: BinaryExpression[0,11] operator=">"
      left: BinaryExpression[0,7] operator="<"
        left: NewExpression[0,5]
          callee: Identifier[4,5] name="C"
        right: Identifier[6,7] name="T"
      right: Identifier[9,10] name="e"
```

## prints {"mode":"beautify"}: code

```
new C() < T > e;
```

## prints {"mode":"minify"}: code

```
new C<T>e;
```

## prints {"mode":"copy"}: code

```
new C<T>(e);

```
