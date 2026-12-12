## tokenizes: tokens

```
([0,1] class[1,6] {[7,8] }[8,9] )[9,10] ([10,11] class[11,16] {[17,18] }[18,19] )[19,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: CallExpression[0,20]
      callee: ClassExpression[1,9]
        body: ClassBody[7,9]
      arguments: ClassExpression[11,19]
        body: ClassBody[17,19]
```

## prints {"mode":"beautify"}: code

```
(class {})(class {});
```

## prints {"mode":"minify"}: code

```
(class{})(class{});
```

## prints {"mode":"copy"}: code

```
(class {})(class {});

```
