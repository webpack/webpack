## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] class[8,13] {[14,15] }[15,16] :[17,18] name[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: AssignmentExpression[0,20] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,20]
        test: Identifier[4,5] name="a"
        consequent: ClassExpression[8,16]
          body: ClassBody[14,16]
        alternate: Identifier[19,20] name="b"
```

## prints {"mode":"beautify"}: code

```
x = a ? class {} : b;
```

## prints {"mode":"minify"}: code

```
x=a?class{}:b;
```
