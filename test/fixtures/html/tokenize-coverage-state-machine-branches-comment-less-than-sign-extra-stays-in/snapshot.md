## tokenizes: tokens

```
comment[0,11|4,8|0,4]<!-- end=11
```

## parses: tree

```
Document[0,11]
  childNodes[0]: Comment[0,11] value=" << "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[11,11]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- << -->
```
