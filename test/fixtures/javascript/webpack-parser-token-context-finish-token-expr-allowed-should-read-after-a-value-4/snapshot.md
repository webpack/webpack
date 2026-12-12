## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] /[4,5] name[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,7] operator="/"
      left: MemberExpression[0,3]
        object: Identifier[0,1] name="a"
        property: Identifier[2,3] name="b"
      right: Identifier[6,7] name="c"
```

## prints {"mode":"beautify"}: code

```
a.b / c;
```

## prints {"mode":"minify"}: code

```
a.b/c;
```

## prints {"mode":"copy"}: code

```
a.b / c
```
