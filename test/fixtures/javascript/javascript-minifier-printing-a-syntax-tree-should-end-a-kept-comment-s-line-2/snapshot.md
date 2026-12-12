## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] comment[5,17|7,15|5,7]/* name[19,20] ([20,21] )[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="f"
  body[1]: ExpressionStatement[19,23]
    expression: CallExpression[19,22]
      callee: Identifier[19,20] name="g"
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

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f();
/*! a
 b */
g();
```

## prints {"mode":"copy"}: code

```
"f(); /*! a\r\n b */\r\ng();"
```
