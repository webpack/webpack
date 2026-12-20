## tokenizes: tokens

```
with[0,4] ([5,6] name[6,7] )[7,8] if[9,11] ([12,13] name[13,14] ==/!=/===/!==[15,17] null[18,22] )[22,23] name[24,25] .[25,26] name[26,27] ([27,28] )[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="script"
  body: WithStatement[0,30]
    object: Identifier[6,7] name="o"
    body: IfStatement[9,30]
      test: BinaryExpression[13,22] operator="!="
        left: Identifier[13,14] name="a"
        right: Literal[18,22] raw="null"
      consequent: ExpressionStatement[24,30]
        expression: CallExpression[24,29]
          callee: MemberExpression[24,27]
            object: Identifier[24,25] name="a"
            property: Identifier[26,27] name="b"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
with(o)a!=null&&a.b();
```
