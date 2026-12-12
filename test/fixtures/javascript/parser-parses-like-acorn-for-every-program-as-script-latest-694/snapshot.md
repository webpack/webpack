## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] name[5,6] ,[6,7] ][7,8] .[8,9] name[9,10] =[11,12] name[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: AssignmentExpression[4,14] operator="="
        left: MemberExpression[4,10]
          object: ArrayExpression[4,8]
            elements: Identifier[5,6] name="a"
          property: Identifier[9,10] name="b"
        right: Identifier[13,14] name="c"
```

## prints {"mode":"beautify"}: code

```
x = [a].b = c;
```

## prints {"mode":"minify"}: code

```
x=[a].b=c;
```

## prints {"mode":"copy"}: code

```
x = [a,].b = c;
```
