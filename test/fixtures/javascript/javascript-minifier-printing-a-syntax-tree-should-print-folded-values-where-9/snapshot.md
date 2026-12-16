## tokenizes: tokens

```
name[0,1] ([1,2] ([2,3] new[3,6] name[7,12] ([12,13] )[13,14] )[14,15] .[15,16] name[16,21] )[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: CallExpression[0,22]
      callee: Identifier[0,1] name="f"
      arguments: MemberExpression[2,21]
        object: NewExpression[3,14]
          callee: Identifier[7,12] name="Error"
        property: Identifier[16,21] name="stack"
```

## prints {"mode":"beautify"}: code

```
f((new Error()).stack);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
f(Error().stack);
```

## prints {"mode":"minify"}: code

```
f((new Error).stack);
```
