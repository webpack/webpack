## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?.[5,7] name[7,8] .[8,9] name[9,10] ?.[10,12] name[12,13] .[13,14] name[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,1] name="x"
      right: ChainExpression[4,15]
        expression: MemberExpression[4,15]
          object: MemberExpression[4,13] optional
            object: MemberExpression[4,10]
              object: MemberExpression[4,8] optional
                object: Identifier[4,5] name="a"
                property: Identifier[7,8] name="b"
              property: Identifier[9,10] name="c"
            property: Identifier[12,13] name="d"
          property: Identifier[14,15] name="e"
```

## prints {"mode":"beautify"}: code

```
x = a?.b.c?.d.e;
```

## prints {"mode":"minify"}: code

```
x=a?.b.c?.d.e;
```
