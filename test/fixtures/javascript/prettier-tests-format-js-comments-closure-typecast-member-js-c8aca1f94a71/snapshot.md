## tokenizes: tokens

```
name[0,3] =[4,5] ([6,7] comment[7,26|9,24|7,9]/* ([27,28] name[28,31] )[31,32] .[32,33] name[33,36] )[36,37] ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: AssignmentExpression[0,37] operator="="
      left: Identifier[0,3] name="foo"
      right: MemberExpression[27,36]
        object: Identifier[28,31] name="baz"
        property: Identifier[33,36] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo = baz.bar;
```

## prints {"mode":"minify"}: code

```
foo=baz.bar;
```

## prints {"mode":"copy"}: code

```
foo = (/** @type {!Baz} */ (baz).bar);

```
