## tokenizes: tokens

```
with[0,4] ([4,5] name[5,6] )[6,7] ([7,8] num[8,9] ,[9,10] name[10,13] )[13,14] ([14,15] )[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: WithStatement[0,16]
    object: Identifier[5,6] name="o"
    body: ExpressionStatement[7,16]
      expression: CallExpression[7,16]
        callee: SequenceExpression[8,13]
          expressions[0]: Literal[8,9] value=0 raw="0"
          expressions[1]: Identifier[10,13] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
with(o)(0,foo)();
```
