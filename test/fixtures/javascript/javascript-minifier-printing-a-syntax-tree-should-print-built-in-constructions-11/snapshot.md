## tokenizes: tokens

```
export[0,6] default[7,14] name[15,21] ([21,22] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExportDefaultDeclaration[0,23]
    declaration: CallExpression[15,23]
      callee: Identifier[15,21] name="Object"
```

## prints {"mode":"beautify"}: code

```
export default Object();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
export default{};
```

## prints {"mode":"copy"}: code

```
export default Object()
```
