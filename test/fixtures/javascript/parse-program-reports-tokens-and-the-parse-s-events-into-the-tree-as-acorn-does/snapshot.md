## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* name[8,9] +/-[10,11] name[12,13] name[14,15] =[16,17] [[18,19] num[19,20] ,[20,21] ][21,22] ;[22,23] regexp[24,28|25,26|27,28]=/x/g end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ExpressionStatement[8,13]
    expression: BinaryExpression[8,13] operator="+"
      left: Identifier[8,9] name="a"
      right: Identifier[12,13] name="b"
  body[1]: ExpressionStatement[14,23]
    expression: AssignmentExpression[14,22] operator="="
      left: Identifier[14,15] name="c"
      right: ArrayExpression[18,22]
        elements: Literal[19,20] value=1 raw="1"
  body[2]: ExpressionStatement[24,28]
    expression: Literal[24,28] raw="/x/g"
```

## prints {"mode":"beautify"}: code

```
a + b;
c = [1];
/x/g;
```

## prints {"mode":"minify"}: code

```
a+b;c=[1];/x/g;
```

## prints {"mode":"copy"}: code

```
/* c */ a + b
c = [1,]; /x/g
```
