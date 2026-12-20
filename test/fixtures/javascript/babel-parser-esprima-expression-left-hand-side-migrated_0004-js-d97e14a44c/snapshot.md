## tokenizes: tokens

```
new[0,3] name[4,7] ([7,8] )[8,9] .[9,10] name[10,13] ([13,14] )[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: CallExpression[0,15]
      callee: MemberExpression[0,13]
        object: NewExpression[0,9]
          callee: Identifier[4,7] name="foo"
        property: Identifier[10,13] name="bar"
```

## prints {"mode":"beautify"}: code

```
(new foo()).bar();
```

## prints {"mode":"copy"}: code

```
new foo().bar()

```

## prints {"mode":"minify"}: code

```
(new foo).bar();
```
