## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,4] ][4,5] ;[5,6] name[6,7] ([7,8] )[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body[0]: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,5]
        elements: Identifier[3,4] name="a"
  body[1]: ExpressionStatement[6,10]
    expression: CallExpression[6,9]
      callee: Identifier[6,7] name="g"
```

## prints {"mode":"beautify"}: code

```
x = [a];
g();
```

## prints {"mode":"minify"}: code

```
x=[a];g();
```

## prints {"mode":"copy"}: code

```
x=[a];g();
```
