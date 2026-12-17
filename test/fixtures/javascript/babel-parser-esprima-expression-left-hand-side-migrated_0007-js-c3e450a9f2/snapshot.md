## tokenizes: tokens

```
([0,1] new[2,5] name[6,9] )[9,10] .[10,11] name[11,14] ([14,15] )[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: CallExpression[0,16]
      callee: MemberExpression[0,14]
        object: NewExpression[2,9]
          callee: Identifier[6,9] name="foo"
        property: Identifier[11,14] name="bar"
```

## prints {"mode":"beautify"}: code

```
(new foo()).bar();
```

## prints {"mode":"copy"}: code

```
( new foo).bar()

```

## prints {"mode":"minify"}: code

```
(new foo).bar();
```
