## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] name[5,6] ||[7,9] name[10,11] )[11,12] ??[13,15] name[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: LogicalExpression[4,17] operator="??"
        left: LogicalExpression[5,11] operator="||"
          left: Identifier[5,6] name="a"
          right: Identifier[10,11] name="b"
        right: Identifier[16,17] name="c"
```

## prints {"mode":"beautify"}: code

```
x = (a || b) ?? c;
```

## prints {"mode":"minify"}: code

```
x=(a||b)??c;
```
