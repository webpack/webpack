## tokenizes: tokens

```
([0,1] ([1,2] ([2,3] name[3,8] )[8,9] )[9,10] )[10,11] ;[11,12] name[13,19] +/-[20,21] ([22,23] ([23,24] name[24,29] )[29,30] )[30,31] ;[31,32] ([33,34] ([34,35] name[35,41] )[41,42] )[42,43] ;[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: Identifier[3,8] name="first"
  body[1]: ExpressionStatement[13,32]
    expression: BinaryExpression[13,31] operator="+"
      left: Identifier[13,19] name="second"
      right: Identifier[24,29] name="third"
  body[2]: ExpressionStatement[33,44]
    expression: Identifier[35,41] name="fourth"
```

## prints {"mode":"beautify"}: code

```
first;
second + third;
fourth;
```

## prints {"mode":"minify"}: code

```
first;second+third;fourth;
```

## prints {"mode":"copy"}: code

```
(((first))); second + ((third)); ((fourth));
```
