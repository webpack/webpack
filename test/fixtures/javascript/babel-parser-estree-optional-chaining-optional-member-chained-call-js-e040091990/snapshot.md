## tokenizes: tokens

```
name[0,3] ?.[3,5] name[5,8] ([8,9] )[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: ChainExpression[0,10]
      expression: CallExpression[0,10]
        callee: MemberExpression[0,8] optional
          object: Identifier[0,3] name="foo"
          property: Identifier[5,8] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo?.bar();
```

## prints {"mode":"copy"}: code

```
foo?.bar()

```
