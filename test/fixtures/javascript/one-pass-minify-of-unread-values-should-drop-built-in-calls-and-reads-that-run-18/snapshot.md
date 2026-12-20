## tokenizes: tokens

```
name[0,6] .[6,7] name[7,31] ([31,32] {[32,33] }[33,34] ,[34,35] name[35,36] )[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: CallExpression[0,37]
      callee: MemberExpression[0,31]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,31] name="getOwnPropertyDescriptor"
      arguments[0]: ObjectExpression[32,34]
      arguments[1]: Identifier[35,36] name="a"
```

## prints {"mode":"beautify"}: code

```
Object.getOwnPropertyDescriptor({}, a);
```

## prints {"mode":"minify"}: code

```
Object.getOwnPropertyDescriptor({},a);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.getOwnPropertyDescriptor({},a);
```

## prints {"mode":"copy"}: code

```
Object.getOwnPropertyDescriptor({},a)
```
