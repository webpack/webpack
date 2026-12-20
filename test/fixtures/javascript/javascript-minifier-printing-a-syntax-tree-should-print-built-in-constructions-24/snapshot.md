## tokenizes: tokens

```
with[0,4] ([4,5] name[5,6] )[6,7] name[7,13] ([13,14] name[14,15] )[15,16] ([16,17] name[17,18] )[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="script"
  body: WithStatement[0,19]
    object: Identifier[5,6] name="o"
    body: ExpressionStatement[7,19]
      expression: CallExpression[7,19]
        callee: CallExpression[7,16]
          callee: Identifier[7,13] name="Object"
          arguments: Identifier[14,15] name="f"
        arguments: Identifier[17,18] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
with(o)Object(f)(x);
```
