## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] =[6,7] name[8,9] ;[9,10] name[11,12] _=[13,16] num[17,18] ;[18,19] name[20,21] _=[22,25] name[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="a"
      right: AssignmentExpression[4,9] operator="="
        left: Identifier[4,5] name="b"
        right: Identifier[8,9] name="c"
  body[1]: ExpressionStatement[11,19]
    expression: AssignmentExpression[11,18] operator="**="
      left: Identifier[11,12] name="d"
      right: Literal[17,18] value=2 raw="2"
  body[2]: ExpressionStatement[20,28]
    expression: AssignmentExpression[20,27] operator="??="
      left: Identifier[20,21] name="e"
      right: Identifier[26,27] name="f"
```

## prints {"mode":"beautify"}: code

```
a = b = c;
d **= 2;
e ??= f;
```

## prints {"mode":"minify"}: code

```
a=b=c;d**=2;e??=f;
```

## prints {"mode":"copy"}: code

```
a = b = c; d **= 2; e ??= f;
```
