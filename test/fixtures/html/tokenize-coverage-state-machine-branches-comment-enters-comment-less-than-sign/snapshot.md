## tokenizes: tokens

```
comment[0,14|4,11|0,4]<!-- end=14
```

## parses: tree

```
Document[0,14]
  childNodes[0]: Comment[0,14] value=" a < b "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[14,14]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- a < b -->
```
