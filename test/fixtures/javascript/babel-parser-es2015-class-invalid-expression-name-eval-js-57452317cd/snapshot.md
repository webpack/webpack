## tokenizes: tokens

```
([0,1] class[1,6] name[7,11] {[12,13] }[13,14] )[14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: ClassExpression[1,14]
      id: Identifier[7,11] name="eval"
      body: ClassBody[12,14]
```

## prints {"mode":"beautify"}: code

```
(class eval {});
```

## prints {"mode":"minify"}: code

```
(class eval{});
```

## prints {"mode":"copy"}: code

```
(class eval {});

```
