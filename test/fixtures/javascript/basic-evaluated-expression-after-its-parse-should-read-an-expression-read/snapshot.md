## tokenizes: tokens

```
name[0,3] ([3,4] name[4,5] .[5,6] name[6,7] )[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: CallExpression[0,8]
      callee: Identifier[0,3] name="use"
      arguments: MemberExpression[4,7]
        object: Identifier[4,5] name="a"
        property: Identifier[6,7] name="b"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
use(a.b);
```
