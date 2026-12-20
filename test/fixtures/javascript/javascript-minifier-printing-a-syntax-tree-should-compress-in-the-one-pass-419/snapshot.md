## tokenizes: tokens

```
{[0,1] comment[1,12|3,10|1,3]/* }[12,13] name[13,14] ([14,15] )[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body[0]: BlockStatement[0,13]
  body[1]: ExpressionStatement[13,16]
    expression: CallExpression[13,16]
      callee: Identifier[13,14] name="x"
```

## prints {"mode":"beautify"}: code

```
{}
x();
```

## prints {"mode":"minify"}: code

```
{}x();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
{/*! keep */}x();
```

## prints {"mode":"copy"}: code

```
{/*! keep */}x()
```
