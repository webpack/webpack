## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] name[22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: CallExpression[0,24]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="getPrototypeOf"
      arguments: Identifier[22,23] name="a"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
Object.getPrototypeOf(a);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.getPrototypeOf(a);
```
