## tokenizes: tokens

```
([0,1] class[1,6] name[7,16] {[17,18] }[18,19] )[19,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: ClassExpression[1,19]
      id: Identifier[7,16] name="arguments"
      body: ClassBody[17,19]
```

## prints {"mode":"beautify"}: code

```
(class arguments {});
```

## prints {"mode":"minify"}: code

```
(class arguments{});
```

## prints {"mode":"copy"}: code

```
(class arguments {});

```
