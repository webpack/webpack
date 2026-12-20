## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] [[5,6] name[6,7] ][7,8] [[8,9] name[9,10] ][10,11] [[11,12] name[12,13] ][13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: MemberExpression[4,14] computed
        object: MemberExpression[4,11] computed
          object: MemberExpression[4,8] computed
            object: Identifier[4,5] name="a"
            property: Identifier[6,7] name="b"
          property: Identifier[9,10] name="c"
        property: Identifier[12,13] name="d"
```

## prints {"mode":"beautify"}: code

```
x = a[b][c][d];
```

## prints {"mode":"minify"}: code

```
x=a[b][c][d];
```
