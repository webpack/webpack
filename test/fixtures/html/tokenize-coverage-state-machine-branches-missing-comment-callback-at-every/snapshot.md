## tokenizes: tokens

```
warning[4,5]:abrupt-closing-of-empty-comment comment[0,5|4,4|0,4]<!-- end=5
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Comment[0,5]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[4,5]:abrupt-closing-of-empty-comment warning[5,5]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-->
```
