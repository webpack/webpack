## tokenizes: tokens

```
name[0,3] .[3,4] name[4,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: MemberExpression[0,7]
      object: Identifier[0,3] name="fgh"
      property: Identifier[4,7] name="sub"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
fgh.sub;
```
