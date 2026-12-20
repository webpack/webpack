## tokenizes: tokens

```
name[0,1] _=[2,5] name[6,7] ;[7,8] name[9,10] _=[11,14] name[15,16] ;[16,17] name[18,19] _=[20,23] name[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="||="
      left: Identifier[0,1] name="a"
      right: Identifier[6,7] name="b"
  body[1]: ExpressionStatement[9,17]
    expression: AssignmentExpression[9,16] operator="&&="
      left: Identifier[9,10] name="c"
      right: Identifier[15,16] name="d"
  body[2]: ExpressionStatement[18,26]
    expression: AssignmentExpression[18,25] operator="??="
      left: Identifier[18,19] name="e"
      right: Identifier[24,25] name="f"
```

## prints {"mode":"beautify"}: code

```
a ||= b;
c &&= d;
e ??= f;
```

## prints {"mode":"minify"}: code

```
a||=b;c&&=d;e??=f;
```

## prints {"mode":"copy"}: code

```
a ||= b; c &&= d; e ??= f;
```
