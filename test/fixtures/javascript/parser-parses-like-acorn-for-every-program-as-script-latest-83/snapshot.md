## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] .[5,6] name[6,7] =[8,9] name[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,1] name="x"
      right: AssignmentExpression[4,11] operator="="
        left: MemberExpression[4,7]
          object: Identifier[4,5] name="a"
          property: Identifier[6,7] name="b"
        right: Identifier[10,11] name="c"
```

## prints {"mode":"beautify"}: code

```
x = a.b = c;
```

## prints {"mode":"minify"}: code

```
x=a.b=c;
```
