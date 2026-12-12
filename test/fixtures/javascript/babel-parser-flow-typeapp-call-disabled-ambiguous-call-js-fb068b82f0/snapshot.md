## tokenizes: tokens

```
name[0,1] </>/<=/>=[1,2] name[2,3] </>/<=/>=[3,4] ([4,5] name[5,6] )[6,7] ;[7,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: BinaryExpression[0,7] operator=">"
      left: BinaryExpression[0,3] operator="<"
        left: Identifier[0,1] name="f"
        right: Identifier[2,3] name="T"
      right: Identifier[5,6] name="e"
```

## prints {"mode":"beautify"}: code

```
f < T > e;
```

## prints {"mode":"minify"}: code

```
f<T>e;
```

## prints {"mode":"copy"}: code

```
f<T>(e);

```
