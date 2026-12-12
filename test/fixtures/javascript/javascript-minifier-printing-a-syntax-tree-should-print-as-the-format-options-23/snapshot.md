## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] name[5,6] ([6,7] )[7,8] ;[8,9] name[10,11] +/-[12,13] name[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[5,9]
    expression: CallExpression[5,8]
      callee: Identifier[5,6] name="b"
  body[2]: ExpressionStatement[10,14]
    expression: BinaryExpression[10,14] operator="+"
      left: Identifier[10,11] name="c"
      right: Identifier[13,14] name="d"
```

## prints {"mode":"beautify"}: code

```
a();
b();
c + d;
```

## prints {"mode":"minify"}: code

```
a();b();c+d;
```

## prints {"mode":"minify","format":{"semicolons":false}}: code

```
a()
b()
c+d

```

## prints {"mode":"copy"}: code

```
a(); b(); c
+d
```
