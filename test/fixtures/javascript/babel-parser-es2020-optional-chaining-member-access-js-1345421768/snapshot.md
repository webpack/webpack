## tokenizes: tokens

```
name[0,3] ?.[3,5] name[5,8] name[10,13] ?.[13,15] name[15,18] ?.[18,20] name[20,23] name[25,28] .[28,29] name[29,32] ?.[32,34] name[34,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: ChainExpression[0,8]
      expression: MemberExpression[0,8] optional
        object: Identifier[0,3] name="foo"
        property: Identifier[5,8] name="bar"
  body[1]: ExpressionStatement[10,23]
    expression: ChainExpression[10,23]
      expression: MemberExpression[10,23] optional
        object: MemberExpression[10,18] optional
          object: Identifier[10,13] name="foo"
          property: Identifier[15,18] name="bar"
        property: Identifier[20,23] name="baz"
  body[2]: ExpressionStatement[25,37]
    expression: ChainExpression[25,37]
      expression: MemberExpression[25,37] optional
        object: MemberExpression[25,32]
          object: Identifier[25,28] name="foo"
          property: Identifier[29,32] name="bar"
        property: Identifier[34,37] name="baz"
```

## prints {"mode":"beautify"}: code

```
foo?.bar;

foo?.bar?.baz;

foo.bar?.baz;
```

## prints {"mode":"minify"}: code

```
foo?.bar;foo?.bar?.baz;foo.bar?.baz;
```

## prints {"mode":"copy"}: code

```
foo?.bar

foo?.bar?.baz

foo.bar?.baz
```
