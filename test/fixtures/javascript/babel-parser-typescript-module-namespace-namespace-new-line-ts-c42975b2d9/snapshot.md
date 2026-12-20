## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] }[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: Identifier[0,9] name="namespace"
  body[1]: ExpressionStatement[10,13]
    expression: Identifier[10,13] name="Foo"
  body[2]: BlockStatement[14,16]
```

## prints {"mode":"beautify"}: code

```
namespace;
Foo;
{}
```

## prints {"mode":"minify"}: code

```
namespace;Foo;{}
```

## prints {"mode":"copy"}: code

```
namespace
Foo
{}

```
