## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?.[5,7] [[7,8] name[8,9] ?.[9,11] name[11,12] ][12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: ChainExpression[4,13]
        expression: MemberExpression[4,13] computed optional
          object: Identifier[4,5] name="a"
          property: ChainExpression[8,12]
            expression: MemberExpression[8,12] optional
              object: Identifier[8,9] name="b"
              property: Identifier[11,12] name="c"
```

## prints {"mode":"beautify"}: code

```
x = a?.[b?.c];
```

## prints {"mode":"minify"}: code

```
x=a?.[b?.c];
```
