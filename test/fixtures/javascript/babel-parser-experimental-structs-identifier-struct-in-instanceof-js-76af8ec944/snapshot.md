## tokenizes: tokens

```
name[0,6] in[7,9] name[10,16] instanceof[17,27] name[28,34] ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: BinaryExpression[0,34] operator="instanceof"
      left: BinaryExpression[0,16] operator="in"
        left: Identifier[0,6] name="struct"
        right: Identifier[10,16] name="struct"
      right: Identifier[28,34] name="struct"
```

## prints {"mode":"beautify"}: code

```
struct in struct instanceof struct;
```

## prints {"mode":"copy"}: code

```
struct in struct instanceof struct;

```
