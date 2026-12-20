## tokenizes: tokens

```
num[0,1] +/-[1,2] name[2,4] ;[4,5] num[6,7] +/-[7,8] name[8,10] ;[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: BinaryExpression[0,4] operator="+"
      left: Literal[0,1] value=1 raw="1"
      right: Identifier[2,4] name="_1"
  body[1]: ExpressionStatement[6,11]
    expression: BinaryExpression[6,10] operator="-"
      left: Literal[6,7] value=1 raw="1"
      right: Identifier[8,10] name="_1"
```

## prints {"mode":"beautify"}: code

```
1 + _1;
1 - _1;
```

## prints {"mode":"minify"}: code

```
1+_1;1-_1;
```

## prints {"mode":"copy"}: code

```
1+_1;
1-_1;

```
