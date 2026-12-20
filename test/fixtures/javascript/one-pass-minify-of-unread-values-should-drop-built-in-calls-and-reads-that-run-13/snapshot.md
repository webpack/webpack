## tokenizes: tokens

```
name[0,6] .[6,7] name[7,13] ([13,14] {[14,15] }[15,16] ,[16,17] {[17,18] name[18,19] :[19,20] num[20,21] }[21,22] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: CallExpression[0,23]
      callee: MemberExpression[0,13]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,13] name="create"
      arguments[0]: ObjectExpression[14,16]
      arguments[1]: ObjectExpression[17,22]
        properties: Property[18,21] kind="init"
          key: Identifier[18,19] name="a"
          value: Literal[20,21] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Object.create({}, { a: 1 });
```

## prints {"mode":"minify"}: code

```
Object.create({},{a:1});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.create({},{a:1});
```

## prints {"mode":"copy"}: code

```
Object.create({},{a:1})
```
