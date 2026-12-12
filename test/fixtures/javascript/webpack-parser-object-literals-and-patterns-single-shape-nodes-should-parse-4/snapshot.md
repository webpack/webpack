## tokenizes: tokens

```
typeof[0,6] {[7,8] name[9,10] :[10,11] num[12,13] }[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: UnaryExpression[0,15] prefix operator="typeof"
      argument: ObjectExpression[7,15]
        properties: Property[9,13] kind="init"
          key: Identifier[9,10] name="a"
          value: Literal[12,13] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
typeof { a: 1 };
```

## prints {"mode":"minify"}: code

```
typeof{a:1};
```
