## tokenizes: tokens

```
this[0,4] ;[4,5] true[6,10] ;[10,11] false[12,17] ;[17,18] null[19,23] ;[23,24] num[25,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: ThisExpression[0,4]
  body[1]: ExpressionStatement[6,11]
    expression: Literal[6,10] value=true raw="true"
  body[2]: ExpressionStatement[12,18]
    expression: Literal[12,17] value=false raw="false"
  body[3]: ExpressionStatement[19,24]
    expression: Literal[19,23] raw="null"
  body[4]: ExpressionStatement[25,29]
    expression: Literal[25,28] value=1.5 raw="1.5"
```

## prints {"mode":"beautify"}: code

```
this;
true;
false;
null;
1.5;
```

## prints {"mode":"minify"}: code

```
this;true;false;null;1.5;
```

## prints {"mode":"copy"}: code

```
this; true; false; null; 1.5;
```
