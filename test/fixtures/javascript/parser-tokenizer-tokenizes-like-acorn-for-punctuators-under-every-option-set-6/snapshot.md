## tokenizes: tokens

```
name[0,1] _=[2,5] num[6,7] ;[7,8] name[9,10] _=[11,14] num[15,16] ;[16,17] name[18,19] _=[20,24] num[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="<<="
      left: Identifier[0,1] name="a"
      right: Literal[6,7] value=1 raw="1"
  body[1]: ExpressionStatement[9,17]
    expression: AssignmentExpression[9,16] operator=">>="
      left: Identifier[9,10] name="a"
      right: Literal[15,16] value=1 raw="1"
  body[2]: ExpressionStatement[18,27]
    expression: AssignmentExpression[18,26] operator=">>>="
      left: Identifier[18,19] name="a"
      right: Literal[25,26] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a <<= 1;
a >>= 1;
a >>>= 1;
```

## prints {"mode":"minify"}: code

```
a<<=1;a>>=1;a>>>=1;
```

## prints {"mode":"copy"}: code

```
a <<= 1; a >>= 1; a >>>= 1;
```
