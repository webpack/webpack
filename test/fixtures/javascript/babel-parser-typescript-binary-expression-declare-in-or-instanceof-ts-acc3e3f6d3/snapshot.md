## tokenizes: tokens

```
name[0,7] instanceof[8,18] name[19,26] in[27,29] {[30,31] }[31,32] ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: BinaryExpression[0,32] operator="in"
      left: BinaryExpression[0,26] operator="instanceof"
        left: Identifier[0,7] name="declare"
        right: Identifier[19,26] name="declare"
      right: ObjectExpression[30,32]
```

## prints {"mode":"beautify"}: code

```
declare instanceof declare in {};
```

## prints {"mode":"minify"}: code

```
declare instanceof declare in{};
```

## prints {"mode":"copy"}: code

```
declare instanceof declare in {};

```
