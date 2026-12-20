## tokenizes: tokens

```
([0,1] name[1,25] ||[26,28] name[29,30] )[30,31] .[31,32] name[32,36] ;[36,37] ([39,40] name[40,64] ||[65,67] name[68,99] ||[100,102] name[103,124] )[124,125] .[125,126] name[126,130] ;[130,131] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body[0]: ExpressionStatement[0,37]
    expression: MemberExpression[0,36]
      object: LogicalExpression[1,30] operator="||"
        left: Identifier[1,25] name="veryLongVeryLongVeryLong"
        right: Identifier[29,30] name="e"
      property: Identifier[32,36] name="prop"
  body[1]: ExpressionStatement[39,131]
    expression: MemberExpression[39,130]
      object: LogicalExpression[40,124] operator="||"
        left: LogicalExpression[40,99] operator="||"
          left: Identifier[40,64] name="veryLongVeryLongVeryLong"
          right: Identifier[68,99] name="anotherVeryLongVeryLongVeryLong"
        right: Identifier[103,124] name="veryVeryVeryLongError"
      property: Identifier[126,130] name="prop"
```

## prints {"mode":"beautify"}: code

```
(veryLongVeryLongVeryLong || e).prop;

(
    veryLongVeryLongVeryLong ||
    anotherVeryLongVeryLongVeryLong || veryVeryVeryLongError
  ).prop;
```

## prints {"mode":"minify"}: code

```
(veryLongVeryLongVeryLong||e).prop;(veryLongVeryLongVeryLong||anotherVeryLongVeryLongVeryLong||veryVeryVeryLongError).prop;
```

## prints {"mode":"copy"}: code

```
(veryLongVeryLongVeryLong || e).prop;

(veryLongVeryLongVeryLong || anotherVeryLongVeryLongVeryLong || veryVeryVeryLongError).prop;

```
