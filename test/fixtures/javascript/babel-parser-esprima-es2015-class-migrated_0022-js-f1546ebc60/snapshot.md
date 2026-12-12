## tokenizes: tokens

```
([0,1] class[1,6] {[7,8] }[8,9] )[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: ClassExpression[1,9]
      body: ClassBody[7,9]
```

## prints {"mode":"beautify"}: code

```
(class {});
```

## prints {"mode":"minify"}: code

```
(class{});
```

## prints {"mode":"copy"}: code

```
(class {})

```
