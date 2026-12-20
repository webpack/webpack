## tokenizes: tokens

```
comment[0,15|4,12|0,4]<!-- end=15
```

## parses: tree

```
Document[0,15]
  childNodes[0]: Comment[0,15] value=" a --!- "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[15,15]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- a --!- -->
```
