## tokenizes: tokens

```
([0,1] class[1,6] extends[7,14] name[15,18] {[19,20] }[20,21] )[21,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ClassExpression[1,21]
      superClass: Identifier[15,18] name="Foo"
      body: ClassBody[19,21]
```

## prints {"mode":"beautify"}: code

```
(class extends Foo {});
```

## prints {"mode":"minify"}: code

```
(class extends Foo{});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(class extends Foo{});
```

## prints {"mode":"copy"}: code

```
(class extends Foo {});

```
