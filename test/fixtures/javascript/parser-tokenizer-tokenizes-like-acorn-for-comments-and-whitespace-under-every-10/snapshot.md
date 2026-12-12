## tokenizes: tokens

```
name[12,13] name[14,15] name[16,17] name[19,20] name[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body[0]: ExpressionStatement[12,13]
    expression: Identifier[12,13] name="a"
  body[1]: ExpressionStatement[14,15]
    expression: Identifier[14,15] name="b"
  body[2]: ExpressionStatement[16,17]
    expression: Identifier[16,17] name="c"
  body[3]: ExpressionStatement[19,20]
    expression: Identifier[19,20] name="d"
  body[4]: ExpressionStatement[21,22]
    expression: Identifier[21,22] name="e"
```

## prints {"mode":"beautify"}: code

```
a;
b;
c;
d;
e;
```

## prints {"mode":"minify"}: code

```
a;b;c;d;e;
```

## prints {"mode":"copy"}: code

```
"\t\u000b\f  ﻿     　a b c\r\nd\re"
```
