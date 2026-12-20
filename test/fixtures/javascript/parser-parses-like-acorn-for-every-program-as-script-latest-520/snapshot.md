## tokenizes: tokens

```
([0,1] name[1,2] =[3,4] num[5,6] )[6,7] ?[8,9] name[10,11] :[12,13] name[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ConditionalExpression[0,15]
      test: AssignmentExpression[1,6] operator="="
        left: Identifier[1,2] name="a"
        right: Literal[5,6] value=1 raw="1"
      consequent: Identifier[10,11] name="b"
      alternate: Identifier[14,15] name="c"
```

## prints {"mode":"beautify"}: code

```
(a = 1) ? b : c;
```

## prints {"mode":"minify"}: code

```
(a=1)?b:c;
```
