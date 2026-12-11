## tokenizes: tokens

```
name[0,1] .[1,2] name[2,3] ?.[3,5] name[5,6] ([6,7] )[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: ChainExpression[0,8]
      expression: CallExpression[0,8]
        callee: MemberExpression[0,6] optional
          object: MemberExpression[0,3]
            object: Identifier[0,1] name="a"
            property: Identifier[2,3] name="b"
          property: Identifier[5,6] name="c"
```

## prints {"mode":"beautify"}: code

```
a.b?.c();
```

## prints {"mode":"copy"}: code

```
a.b?.c()
```
