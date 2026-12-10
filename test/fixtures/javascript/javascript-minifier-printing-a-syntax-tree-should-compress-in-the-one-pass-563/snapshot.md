## tokenizes: tokens

```
with[0,4] ([4,5] name[5,6] )[6,7] name[7,8] ==/!=/===/!==[8,10] null[10,14] &&[14,16] name[16,17] .[17,18] name[18,19] ([19,20] )[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="script"
  body: WithStatement[0,21]
    object: Identifier[5,6] name="o"
    body: ExpressionStatement[7,21]
      expression: LogicalExpression[7,21] operator="&&"
        left: BinaryExpression[7,14] operator="!="
          left: Identifier[7,8] name="a"
          right: Literal[10,14] raw="null"
        right: CallExpression[16,21]
          callee: MemberExpression[16,19]
            object: Identifier[16,17] name="a"
            property: Identifier[18,19] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":{"toplevel":false},"ecma":2020}: code

```
with(o)a!=null&&a.b();
```
