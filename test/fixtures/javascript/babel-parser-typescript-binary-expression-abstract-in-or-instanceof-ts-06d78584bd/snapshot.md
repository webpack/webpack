## tokenizes: tokens

```
name[0,8] instanceof[9,19] name[20,28] in[29,31] {[32,33] }[33,34] ;[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: BinaryExpression[0,34] operator="in"
      left: BinaryExpression[0,28] operator="instanceof"
        left: Identifier[0,8] name="abstract"
        right: Identifier[20,28] name="abstract"
      right: ObjectExpression[32,34]
```

## prints {"mode":"beautify"}: code

```
abstract instanceof abstract in {};
```

## prints {"mode":"minify"}: code

```
abstract instanceof abstract in{};
```

## prints {"mode":"copy"}: code

```
abstract instanceof abstract in {};

```
