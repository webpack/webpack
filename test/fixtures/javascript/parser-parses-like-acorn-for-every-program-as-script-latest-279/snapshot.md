## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?.[5,7] name[7,8] ?.[8,10] name[10,11] ?.[11,13] name[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: ChainExpression[4,14]
        expression: MemberExpression[4,14] optional
          object: MemberExpression[4,11] optional
            object: MemberExpression[4,8] optional
              object: Identifier[4,5] name="a"
              property: Identifier[7,8] name="b"
            property: Identifier[10,11] name="c"
          property: Identifier[13,14] name="d"
```

## prints {"mode":"beautify"}: code

```
x = a?.b?.c?.d;
```

## prints {"mode":"minify"}: code

```
x=a?.b?.c?.d;
```
