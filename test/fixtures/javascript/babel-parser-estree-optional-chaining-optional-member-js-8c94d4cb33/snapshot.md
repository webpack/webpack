## tokenizes: tokens

```
name[0,3] ?.[3,5] name[5,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ChainExpression[0,8]
      expression: MemberExpression[0,8] optional
        object: Identifier[0,3] name="foo"
        property: Identifier[5,8] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo?.bar;
```

## prints {"mode":"copy"}: code

```
foo?.bar

```
