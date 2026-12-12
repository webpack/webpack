## tokenizes: tokens

```
name[0,3] ?.[3,5] name[5,8] .[8,9] name[9,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ChainExpression[0,12]
      expression: MemberExpression[0,12]
        object: MemberExpression[0,8] optional
          object: Identifier[0,3] name="foo"
          property: Identifier[5,8] name="bar"
        property: Identifier[9,12] name="qux"
```

## prints {"mode":"beautify"}: code

```
foo?.bar.qux;
```

## prints {"mode":"copy"}: code

```
foo?.bar.qux

```
