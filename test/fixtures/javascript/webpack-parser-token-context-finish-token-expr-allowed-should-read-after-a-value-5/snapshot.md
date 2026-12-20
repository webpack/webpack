## tokenizes: tokens

```
name[0,1] [[1,2] name[2,3] ][3,4] /[5,6] name[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: BinaryExpression[0,8] operator="/"
      left: MemberExpression[0,4] computed
        object: Identifier[0,1] name="a"
        property: Identifier[2,3] name="b"
      right: Identifier[7,8] name="c"
```

## prints {"mode":"beautify"}: code

```
a[b] / c;
```

## prints {"mode":"minify"}: code

```
a[b]/c;
```

## prints {"mode":"copy"}: code

```
a[b] / c
```
