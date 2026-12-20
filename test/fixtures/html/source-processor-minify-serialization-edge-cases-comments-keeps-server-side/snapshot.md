## tokenizes: tokens

```
comment[0,33|4,30|0,4]<!-- end=33
```

## parses: tree

```
Document[0,33]
  childNodes[0]: Comment[0,33] value="#include virtual=\"a.html\" "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[33,33]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!--#include virtual="a.html" -->
```
