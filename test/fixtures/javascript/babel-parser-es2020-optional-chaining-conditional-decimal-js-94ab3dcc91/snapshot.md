## tokenizes: tokens

```
true[0,4] ?[4,5] num[5,7]=0.3 :[7,8] num[8,9] true[11,15] ?[16,17] num[18,20]=0.3 :[21,22] num[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: ConditionalExpression[0,9]
      test: Literal[0,4] value=true raw="true"
      consequent: Literal[5,7] value=0.3 raw=".3"
      alternate: Literal[8,9] value=0 raw="0"
  body[1]: ExpressionStatement[11,24]
    expression: ConditionalExpression[11,24]
      test: Literal[11,15] value=true raw="true"
      consequent: Literal[18,20] value=0.3 raw=".3"
      alternate: Literal[23,24] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
true ? .3 : 0;

true ? .3 : 0;
```

## prints {"mode":"minify"}: code

```
true?.3:0;true?.3:0;
```

## prints {"mode":"copy"}: code

```
true?.3:0

true ? .3 : 0

```
