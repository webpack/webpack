## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] ;[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: ChainExpression[0,4]
      expression: MemberExpression[0,4] optional
        object: Identifier[0,1] name="a"
        property: Identifier[3,4] name="b"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a?.b;
```
