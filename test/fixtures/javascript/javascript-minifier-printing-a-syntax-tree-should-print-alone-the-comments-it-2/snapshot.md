## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] comment[5,16|7,14|5,7]/* name[17,18] ([18,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="f"
  body[1]: ExpressionStatement[17,21]
    expression: CallExpression[17,20]
      callee: Identifier[17,18] name="g"
```

## prints {"mode":"beautify"}: code

```
f();
g();
```

## prints {"mode":"minify"}: code

```
f();g();
```

## prints {"mode":"minify","compress":false,"mangle":false,"format":{}}: code

```
f();/*! late */g();
```

## prints {"mode":"copy"}: code

```
f(); /*! late */ g();
```
