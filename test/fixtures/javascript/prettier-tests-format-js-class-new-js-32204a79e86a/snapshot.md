## tokenizes: tokens

```
new[0,3] class[4,9] {[10,11] }[11,12] ;[12,13] new[14,17] name[18,22] ([22,23] class[23,28] {[29,30] }[30,31] )[31,32] ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: NewExpression[0,12]
      callee: ClassExpression[4,12]
        body: ClassBody[10,12]
  body[1]: ExpressionStatement[14,33]
    expression: NewExpression[14,32]
      callee: Identifier[18,22] name="Ctor"
      arguments: ClassExpression[23,31]
        body: ClassBody[29,31]
```

## prints {"mode":"beautify"}: code

```
new class {}();
new Ctor(class {});
```

## prints {"mode":"minify"}: code

```
new class{};new Ctor(class{});
```

## prints {"mode":"copy"}: code

```
new class {};
new Ctor(class {});

```
