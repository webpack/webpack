## tokenizes: tokens

```
name[0,1] =[2,3] regexp[4,12|5,9|10,12]=/ab+c/gi ;[12,13] name[14,15] =[16,17] regexp[18,23|19,22]=/[/]/ ;[23,24] name[25,26] =[27,28] name[29,30] /[31,32] name[33,34] /[35,36] name[37,38] ;[38,39] name[40,41] =[42,43] regexp[44,47|45,46]=/=/ ;[47,48] name[49,50] =[51,52] name[53,54] _=[55,57] regexp[57,61|58,60]=/ b/ ;[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,12] raw="/ab+c/gi"
  body[1]: ExpressionStatement[14,24]
    expression: AssignmentExpression[14,23] operator="="
      left: Identifier[14,15] name="x"
      right: Literal[18,23] raw="/[/]/"
  body[2]: ExpressionStatement[25,39]
    expression: AssignmentExpression[25,38] operator="="
      left: Identifier[25,26] name="x"
      right: BinaryExpression[29,38] operator="/"
        left: BinaryExpression[29,34] operator="/"
          left: Identifier[29,30] name="a"
          right: Identifier[33,34] name="b"
        right: Identifier[37,38] name="c"
  body[3]: ExpressionStatement[40,48]
    expression: AssignmentExpression[40,47] operator="="
      left: Identifier[40,41] name="x"
      right: Literal[44,47] raw="/=/"
  body[4]: ExpressionStatement[49,62]
    expression: AssignmentExpression[49,61] operator="="
      left: Identifier[49,50] name="x"
      right: AssignmentExpression[53,61] operator="/="
        left: Identifier[53,54] name="a"
        right: Literal[57,61] raw="/ b/"
```

## prints {"mode":"beautify"}: code

```
x = /ab+c/gi;
x = /[/]/;
x = a / b / c;
x = /=/;
x = a /= / b/;
```

## prints {"mode":"minify"}: code

```
x=/ab+c/gi;x=/[/]/;x=a/b/c;x=/=/;x=a/=/ b/;
```

## prints {"mode":"copy"}: code

```
x = /ab+c/gi; x = /[/]/; x = a / b / c; x = /=/; x = a /=/ b/;
```
