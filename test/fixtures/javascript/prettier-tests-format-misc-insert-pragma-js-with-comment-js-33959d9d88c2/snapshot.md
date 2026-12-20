## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* name[14,17] ([17,18] )[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[14,19]
    expression: CallExpression[14,19]
      callee: Identifier[14,17] name="foo"
```

## prints {"mode":"beautify"}: code

```
foo();
```

## prints {"mode":"copy"}: code

```
/* comment */
foo()

```
