## tokenizes: tokens

```
([0,1] class[1,6] name[7,8] {[9,10] }[10,11] )[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ClassExpression[1,11]
      id: Identifier[7,8] name="A"
      body: ClassBody[9,11]
```

## prints {"mode":"beautify"}: code

```
(class A {});
```

## prints {"mode":"minify"}: code

```
(class A{});
```

## prints {"mode":"copy"}: code

```
(class A {})

```
