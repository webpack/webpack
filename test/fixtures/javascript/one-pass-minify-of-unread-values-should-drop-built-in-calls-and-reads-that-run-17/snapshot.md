## tokenizes: tokens

```
name[0,6] .[6,7] name[7,21] ([21,22] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: CallExpression[0,23]
      callee: MemberExpression[0,21]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,21] name="getPrototypeOf"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
Object.getPrototypeOf();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.getPrototypeOf();
```
