## tokenizes: tokens

```
with[0,4] ([4,5] name[5,6] )[6,7] ([7,8] name[8,9] ?[9,10] name[10,13] :[13,14] name[14,17] )[17,18] ([18,19] )[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body: WithStatement[0,20]
    object: Identifier[5,6] name="o"
    body: ExpressionStatement[7,20]
      expression: CallExpression[7,20]
        callee: ConditionalExpression[8,17]
          test: Identifier[8,9] name="c"
          consequent: Identifier[10,13] name="foo"
          alternate: Identifier[14,17] name="foo"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
with(o)(c,foo)();
```
