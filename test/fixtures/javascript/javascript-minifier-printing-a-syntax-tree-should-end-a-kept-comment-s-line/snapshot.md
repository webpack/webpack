## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] comment[6,18|8,16|6,8]/* name[20,21] ([21,22] )[22,23] ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="f"
  body[1]: ExpressionStatement[20,24]
    expression: CallExpression[20,23]
      callee: Identifier[20,21] name="g"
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
"f();\r\n/*! a\r\n b */\r\ng();"
```
