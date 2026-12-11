## tokenizes: tokens

```
warning[6,7]:unexpected-null-character comment[0,12|4,9|0,4]<!-- end=12
```

## parses: tree

```
Document[0,12]
  childNodes[0]: Comment[0,12] value=" a�b "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[6,7]:unexpected-null-character warning[12,12]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
"<!-- a\u0000b -->"
```
