## tokenizes: tokens

```
name[0,1] ?[1,2] name[2,3] :[3,4] name[4,5] ;[5,6] with[6,10] ([10,11] name[11,12] )[12,13] name[13,14] ?[14,15] name[15,16] :[16,17] name[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="script"
  body[0]: ExpressionStatement[0,6]
    expression: ConditionalExpression[0,5]
      test: Identifier[0,1] name="x"
      consequent: Identifier[2,3] name="x"
      alternate: Identifier[4,5] name="y"
  body[1]: WithStatement[6,18]
    object: Identifier[11,12] name="o"
    body: ExpressionStatement[13,18]
      expression: ConditionalExpression[13,18]
        test: Identifier[13,14] name="x"
        consequent: Identifier[15,16] name="x"
        alternate: Identifier[17,18] name="y"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:6)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x?x:y;with(o)x?x:y;
```
