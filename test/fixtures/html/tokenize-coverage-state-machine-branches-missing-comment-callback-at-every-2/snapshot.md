## tokenizes: tokens

```
warning[5,6]:abrupt-closing-of-empty-comment comment[0,6|4,4|0,4]<!-- end=6
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,6]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[5,6]:abrupt-closing-of-empty-comment warning[6,6]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!--->
```
