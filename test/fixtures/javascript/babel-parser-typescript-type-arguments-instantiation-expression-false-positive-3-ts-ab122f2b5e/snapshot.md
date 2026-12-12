## tokenizes: tokens

```
name[0,1] </>/<=/>=[2,3] name[4,5] </>/<=/>=[6,7] true[8,12] ;[12,13] name[14,15] </>/<=/>=[16,17] name[18,19] </>/<=/>=[20,21] +/-[22,23] num[23,24] ;[24,25] name[26,27] </>/<=/>=[28,29] name[30,31] </>/<=/>=[32,33] +/-[34,35] num[35,36] ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: BinaryExpression[0,12] operator=">"
      left: BinaryExpression[0,5] operator="<"
        left: Identifier[0,1] name="f"
        right: Identifier[4,5] name="T"
      right: Literal[8,12] value=true raw="true"
  body[1]: ExpressionStatement[14,25]
    expression: BinaryExpression[14,24] operator=">"
      left: BinaryExpression[14,19] operator="<"
        left: Identifier[14,15] name="f"
        right: Identifier[18,19] name="T"
      right: UnaryExpression[22,24] prefix operator="+"
        argument: Literal[23,24] value=1 raw="1"
  body[2]: ExpressionStatement[26,37]
    expression: BinaryExpression[26,36] operator=">"
      left: BinaryExpression[26,31] operator="<"
        left: Identifier[26,27] name="f"
        right: Identifier[30,31] name="T"
      right: UnaryExpression[34,36] prefix operator="-"
        argument: Literal[35,36] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
f < T > true;
f < T > +1;
f < T > -1;
```

## prints {"mode":"minify"}: code

```
f<T>true;f<T>+1;f<T>-1;
```

## prints {"mode":"copy"}: code

```
f < T > true;
f < T > +1;
f < T > -1;

```
