## tokenizes: tokens

```
name[0,5] in[6,8] name[9,14] instanceof[15,25] name[26,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: BinaryExpression[0,31] operator="instanceof"
      left: BinaryExpression[0,14] operator="in"
        left: Identifier[0,5] name="using"
        right: Identifier[9,14] name="using"
      right: Identifier[26,31] name="using"
```

## prints {"mode":"beautify"}: code

```
using in using instanceof using;
```

## prints {"mode":"copy"}: code

```
using in using instanceof using;

```
