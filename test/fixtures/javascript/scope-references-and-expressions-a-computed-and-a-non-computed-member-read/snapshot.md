## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] ;[3,4] name[5,6] [[6,7] name[7,8] ][8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: MemberExpression[0,3]
      object: Identifier[0,1] name="a"
      property: Identifier[2,3] name="b"
  body[1]: ExpressionStatement[5,10]
    expression: MemberExpression[5,9] computed
      object: Identifier[5,6] name="a"
      property: Identifier[7,8] name="c"
```

## prints {"mode":"beautify"}: code

```
a.b;
a[c];
```

## prints {"mode":"minify"}: code

```
a.b;a[c];
```

## prints {"mode":"copy"}: code

```
a.b; a[c];
```
