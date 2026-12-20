## tokenizes: tokens

```
name[0,3] ?.[3,5] name[5,8] ?.[8,10] name[10,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: ChainExpression[0,13]
      expression: MemberExpression[0,13] optional
        object: MemberExpression[0,8] optional
          object: Identifier[0,3] name="foo"
          property: Identifier[5,8] name="bar"
        property: Identifier[10,13] name="qux"
```

## prints {"mode":"beautify"}: code

```
foo?.bar?.qux;
```

## prints {"mode":"copy"}: code

```
foo?.bar?.qux

```
